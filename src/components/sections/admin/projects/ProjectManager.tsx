"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import { deleteProject } from "@/app/admin/(dashboard)/projects/actions";
import { Modal } from "@/components/admin/Modal";
import type { Project } from "@/types";
import { ProjectForm } from "./ProjectForm";

const iconButton =
  "grid size-9 place-items-center rounded-full bg-white/80 text-neutral-700 ring-1 ring-black/10 transition hover:bg-neutral-950 hover:text-white";

export function ProjectManager({ projects }: { projects: Project[] }) {
  // "new" = form tambah, Project = form edit, null = tertutup
  const [editing, setEditing] = useState<Project | "new" | null>(null);
  const [toDelete, setToDelete] = useState<Project | null>(null);
  const [deleteError, setDeleteError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const confirmDelete = () => {
    if (!toDelete) return;
    startTransition(async () => {
      const result = await deleteProject(toDelete.id);
      if (result.error) setDeleteError(result.error);
      else setToDelete(null);
    });
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-500">{projects.length} project</p>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          <LuPlus aria-hidden /> Tambah Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-black/20 p-12 text-center text-sm text-neutral-500">
          Belum ada project. Klik &quot;Tambah Project&quot; untuk memulai.
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <li
              key={project.id}
              style={{ animationDelay: `${index * 70}ms` }}
              className="animate-fade-up overflow-hidden rounded-3xl border border-white/70 bg-white/60 shadow-sm backdrop-blur-xl transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:bg-white/80 hover:shadow-lg motion-reduce:animate-none"
            >
              <div className="relative aspect-video bg-neutral-200">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-neutral-500">
                  {project.description}
                </p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li key={tech} className="rounded-full bg-neutral-950/5 px-2.5 py-1 text-[0.7rem]">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex justify-end gap-2">
                  <button type="button" aria-label={`Edit ${project.title}`} onClick={() => setEditing(project)} className={iconButton}>
                    <LuPencil aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label={`Hapus ${project.title}`}
                    onClick={() => {
                      setDeleteError(undefined);
                      setToDelete(project);
                    }}
                    className={iconButton}
                  >
                    <LuTrash2 aria-hidden />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Dialog tambah / edit */}
      {editing && (
        <Modal
          title={editing === "new" ? "Tambah Project" : "Edit Project"}
          onClose={() => setEditing(null)}
        >
          <ProjectForm
            project={editing === "new" ? null : editing}
            onDone={() => setEditing(null)}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {/* Dialog konfirmasi hapus */}
      {toDelete && (
        <Modal title="Hapus project?" onClose={() => setToDelete(null)}>
          <p className="text-sm text-neutral-600">
            &quot;{toDelete.title}&quot; akan dihapus dan tidak bisa dikembalikan.
          </p>
          {deleteError && <p role="alert" className="mt-3 text-sm text-red-600">{deleteError}</p>}
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => setToDelete(null)} className="rounded-full px-5 py-2.5 text-sm text-neutral-600 transition hover:bg-black/5">
              Batal
            </button>
            <button type="button" disabled={pending} onClick={confirmDelete} className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-60">
              {pending ? "Menghapus…" : "Hapus"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}