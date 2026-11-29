import { Suspense } from "react";
import { verifySession } from "@/lib/auth/dal";
import { AdminShell } from "@/components/admin/AdminShell";

async function AuthGate({ children }: { children: React.ReactNode }) {
  await verifySession();
  return <AdminShell>{children}</AdminShell>;
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-svh place-items-center bg-neutral-200 text-sm text-neutral-500">
          Memuat…
        </div>
      }
    >
      <AuthGate>{children}</AuthGate>
    </Suspense>
  );
}