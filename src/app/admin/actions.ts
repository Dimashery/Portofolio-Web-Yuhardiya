"use server";

import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  SESSION_COOKIE,
  SESSION_HOURS,
  createSessionToken,
} from "@/lib/auth/session";
import { checkRateLimit, resetRateLimit } from "@/lib/auth/rate-limit";

export type LoginState = { error?: string; email?: string } | undefined;

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1).max(200),
});

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const rawEmail = String(formData.get("email") ?? "");

  const parsed = loginSchema.safeParse({
    email: rawEmail,
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Email atau password tidak valid.", email: rawEmail };
  }

  // Batasi percobaan per alamat IP
  const forwarded = (await headers()).get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";
  const limit = checkRateLimit(`login:${ip}`);
  if (!limit.ok) {
    const minutes = Math.ceil(limit.retryAfterSeconds / 60);
    return {
      error: `Terlalu banyak percobaan. Coba lagi dalam ${minutes} menit.`,
      email: rawEmail,
    };
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const hashB64 = process.env.ADMIN_PASSWORD_HASH_B64?.trim();
  const adminHash = hashB64
    ? Buffer.from(hashB64, "base64").toString("utf8")
    : undefined;
  if (!adminEmail || !adminHash) {
    console.error("ADMIN_EMAIL atau ADMIN_PASSWORD_HASH belum diatur.");
    return { error: "Server belum dikonfigurasi.", email: rawEmail };
  }

  console.log("DEBUG", {
    hashLength: adminHash.length, // harus 60
    hashPrefix: adminHash.slice(0, 4), // harus "$2b$" atau "$2a$"
    emailMatch: parsed.data.email.toLowerCase() === adminEmail.toLowerCase(),
  });

  // Password SELALU diperiksa (walau email salah) agar waktu respons sama,
  // sehingga penyerang tidak bisa menebak email dari kecepatan balasan.
  const passwordOk = await bcrypt.compare(parsed.data.password, adminHash);
  const emailOk = parsed.data.email.toLowerCase() === adminEmail.toLowerCase();


  console.log("LOGIN DEBUG", { passwordOk, emailOk, hashLength: adminHash.length });
  
  if (!passwordOk || !emailOk) {
    return { error: "Email atau password salah.", email: rawEmail };
  }

  resetRateLimit(`login:${ip}`);

  const token = await createSessionToken(adminEmail);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 60 * 60,
  });

  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}
