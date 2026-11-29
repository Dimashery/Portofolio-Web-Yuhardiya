import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { projects as seed } from "@/data/project";
import type { Project } from "@/types";

const FILE = path.join(process.cwd(), "data", "store", "projects.json");

async function read(): Promise<Project[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Project[];
  } catch {
    // Belum ada file: mulai dari data awal di src/data/projects.ts
    return structuredClone(seed);
  }
}

async function write(items: Project[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(items, null, 2), "utf8");
}

export async function listProjects() {
  return read();
}

export async function upsertProject(project: Project) {
  const items = await read();
  const index = items.findIndex((p) => p.id === project.id);
  if (index === -1) items.push(project);
  else items[index] = project;
  await write(items);
}

export async function deleteProjectById(id: string) {
  const items = await read();
  await write(items.filter((p) => p.id !== id));
}