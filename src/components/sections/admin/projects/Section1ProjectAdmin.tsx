import { listProjects } from "@/lib/store/projects";
import { ProjectManager } from "./ProjectManager";

export async function Section1ProjectAdmin() {
  const projects = await listProjects();

  return (
    <section className="p-6 md:p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-1 mb-8 max-w-xl text-sm text-neutral-500">
        Kelola project yang tampil di portofolio: tambah, ubah, atau hapus.
      </p>

      <ProjectManager projects={projects} />
    </section>
  );
}