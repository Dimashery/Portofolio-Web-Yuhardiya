"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="relative flex h-svh gap-4 overflow-hidden bg-linear-to-br from-neutral-100 via-neutral-300 to-neutral-200 p-3 md:p-4">
      {/* Bentuk kabur di belakang, memberi efek kaca */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/4 size-96 rounded-full bg-white/70 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 size-112 rounded-full bg-white/60 blur-3xl"
      />

      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />

      <main className="relative z-10 min-w-0 flex-1 overflow-y-auto rounded-4xl border border-white/70 bg-white/45 text-neutral-900 shadow-[0_8px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl">
        {children}
      </main>
    </div>
  );
}