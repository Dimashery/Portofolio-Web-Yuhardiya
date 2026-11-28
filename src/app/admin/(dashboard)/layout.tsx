import { Suspense } from "react";
import { verifySession } from "@/lib/auth/dal";

async function AuthGate({ children }: { children: React.ReactNode }) {
  await verifySession();
  return <>{children}</>;
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-svh place-items-center bg-neutral-950 text-sm text-white/60">
          Memuat…
        </div>
      }
    >
      <AuthGate>{children}</AuthGate>
    </Suspense>
  );
}