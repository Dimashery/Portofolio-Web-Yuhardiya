"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifySession } from "@/lib/auth/dal";
import { deleteProjectById, upsertProject } from "@/lib/store/projects";
import type { Project } from "@/types";

export type ActionResult = { error?: string };

const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .refine(
    (v) => v === "" || (URL.canParse(v) && /^https?:\/\//.test(v)),
    "URL harus diawali http:// atau https://",
  );

const projectSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2, "Judul minimal 2 karakter").max(80, "Judul maksimal 80 karakter"),
  description: z
    .string()
    .trim()
    .min(10, "Deskripsi minimal 10 karakter")
    .max(500, "Deskripsi maksimal 500 karakter"),
  image: z
    .string()
    .trim()
    .regex(/^\/(?!\/)\S*$/, "Path gambar harus diawali / (contoh: /images/projects/a.jpg)"),
  techStack: z
    .string()
    .transform((v) =>
      v
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    )
    .pipe(
      z
        .array(z.string().max(30))
        .min(1, "Isi minimal 1 teknologi")
        .max(12, "Maksimal 12 teknologi"),
    ),
  repoUrl: optionalUrl,
  liveUrl: optionalUrl,
});

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "project"
  );
}

export async function saveProject(formData: FormData): Promise<ActionResult> {
  await verifySession(); // WAJIB: Server Action adalah URL publik

  const parsed = projectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  }

  const { id, title, description, image, techStack, repoUrl, liveUrl } = parsed.data;

  const project: Project = {
    id: id || `${slugify(title)}-${randomUUID().slice(0, 6)}`,
    title,
    description,
    image,
    techStack,
    ...(repoUrl ? { repoUrl } : {}),
    ...(liveUrl ? { liveUrl } : {}),
  };

  await upsertProject(project);
  revalidatePath("/admin/projects");
  revalidatePath("/admin");
  return {};
}

export async function deleteProject(id: string): Promise<ActionResult> {
  await verifySession();

  if (!id) return { error: "ID tidak valid." };

  await deleteProjectById(id);
  revalidatePath("/admin/projects");
  revalidatePath("/admin");
  return {};
}