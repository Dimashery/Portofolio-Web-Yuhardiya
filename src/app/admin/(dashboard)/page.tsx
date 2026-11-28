import { verifySession } from "@/lib/auth/dal";
import { logout } from "../actions";

export default async function AdminDashboardPage() {
  // Lapisan ke-3: halaman memeriksa sendiri, tidak mengandalkan layout saja
  const session = await verifySession();

  return (
    <main className="min-h-svh bg-neutral-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p className="mt-1 text-sm text-white/60">Masuk sebagai {session.email}</p>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border border-white/30 px-5 py-2 text-xs uppercase transition hover:bg-white hover:text-black"
            >
              Keluar
            </button>
          </form>
        </div>

        <p className="mt-10 text-white/70">
          Login berhasil. Menu pengelolaan Projects, Certificates, dan Pesan akan dibuat di
          langkah berikutnya.
        </p>
      </div>
    </main>
  );
}