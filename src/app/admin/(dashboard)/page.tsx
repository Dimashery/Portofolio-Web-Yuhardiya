import { verifySession } from "@/lib/auth/dal";
import { listProjects } from "@/lib/store/projects";

export default async function AdminDashboardPage() {
  const session = await verifySession();
  const projects = await listProjects();

  return (
    <section className="p-6 md:p-10">
      <p className="text-sm text-neutral-500">Selamat datang kembali</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">{session.email}</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl bg-neutral-950 p-6 text-white">
          <p className="text-5xl font-light tracking-tighter">{projects.length}</p>
          <p className="mt-2 text-sm text-white/60">Project terdaftar</p>
        </div>
      </div>
    </section>
  );
}