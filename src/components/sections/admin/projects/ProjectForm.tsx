"use client";

import { useState, useTransition, type FormEvent } from "react";
import { saveProject } from "@/app/admin/(dashboard)/projects/actions";
import type { Project } from "@/types";

type ProjectFormProps = {
  project: Project | null; // null = tambah baru
  onDone: () => void;
  onCancel: () => void;
};

const fieldClass =
  "w-full rounded-2xl bg-white/70 px-4 py-3 text-sm outline-none ring-1 ring-black/10 transition placeholder:text-neutral-400 focus:ring-black/40";

const labelClass = "mb-1.5 block text-xs font-medium text-neutral-700";

export function ProjectForm({ project, onDone, onCancel }: ProjectFormProps) {
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const result = await saveProject(formData);
      if (result.error) setError(result.error);
      else onDone();
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="id" defaultValue={project?.id ?? ""} />

      <div>
        <label htmlFor="title" className={labelClass}>Judul</label>
        <input id="title" name="title" required defaultValue={project?.title} className={fieldClass} placeholder="Nama project" />
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>Deskripsi</label>
        <textarea id="description" name="description" required rows={3} defaultValue={project?.description} className={`${fieldClass} resize-none`} placeholder="Masalah yang diselesaikan dan hasilnya" />
      </div>

      <div>
        <label htmlFor="image" className={labelClass}>Path gambar</label>
        <input id="image" name="image" required defaultValue={project?.image} className={fieldClass} placeholder="/images/projects/nama-file.jpg" />
        <p className="mt-1 text-[0.7rem] text-neutral-500">
          File harus sudah ada di folder public. Tulis tanpa kata &quot;public&quot;.
        </p>
      </div>

      <div>
        <label htmlFor="techStack" className={labelClass}>Teknologi (pisahkan dengan koma)</label>
        <input id="techStack" name="techStack" required defaultValue={project?.techStack.join(", ")} className={fieldClass} placeholder="Next.js, TypeScript, Tailwind CSS" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="repoUrl" className={labelClass}>URL repository (opsional)</label>
          <input id="repoUrl" name="repoUrl" type="url" defaultValue={project?.repoUrl} className={fieldClass} placeholder="https://github.com/..." />
        </div>
        <div>
          <label htmlFor="liveUrl" className={labelClass}>URL demo (opsional)</label>
          <input id="liveUrl" name="liveUrl" type="url" defaultValue={project?.liveUrl} className={fieldClass} placeholder="https://..." />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="rounded-full px-5 py-2.5 text-sm text-neutral-600 transition hover:bg-black/5">
          Batal
        </button>
        <button type="submit" disabled={pending} className="rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60">
          {pending ? "Menyimpan…" : "Simpan"}
        </button>
      </div>
    </form>
  );
}