import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const email = (prompt("Email admin: ") ?? "").trim();
const password = prompt("Password admin (min. 12 karakter): ") ?? "";

if (!email.includes("@") || password.length < 12) {
  console.error("Email tidak valid atau password kurang dari 12 karakter.");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);

// Pastikan hash yang dibuat benar-benar cocok sebelum disimpan
if (!bcrypt.compareSync(password, hash)) {
  console.error("Verifikasi hash gagal.");
  process.exit(1);
}

const managed = ["ADMIN_EMAIL", "ADMIN_PASSWORD_HASH_B64", "ADMIN_PASSWORD_HASH", "SESSION_SECRET"];
const file = ".env.local";

// Pertahankan variabel lain, buang variabel lama milik kita
const kept = existsSync(file)
  ? readFileSync(file, "utf8")
      .split(/\r?\n/)
      .filter((line) => line.trim() && !managed.some((key) => line.startsWith(`${key}=`)))
  : [];

const lines = [
  ...kept,
  `ADMIN_EMAIL=${email}`,
  `ADMIN_PASSWORD_HASH_B64=${Buffer.from(hash).toString("base64")}`,
  `SESSION_SECRET=${randomBytes(32).toString("hex")}`,
];

writeFileSync(file, lines.join("\n") + "\n", "utf8");
console.log("\n.env.local berhasil ditulis. Restart `bun run dev`.");