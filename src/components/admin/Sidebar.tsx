"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuChevronLeft, LuLogOut } from "react-icons/lu";
import { adminNav } from "@/data/admin-navigation";
import { profile } from "@/data/profile";
import { logout } from "@/app/admin/actions";

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  const activeIndex = adminNav.findIndex(({ href }) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href),
  );

  /* Di HP sidebar selalu mode ikon. Mode lebar hanya untuk md ke atas */
  const labelClass = collapsed
    ? "max-w-0 opacity-0"
    : "max-w-0 opacity-0 md:max-w-40 md:opacity-100";

  const itemBase = `flex h-12 w-full items-center gap-3 rounded-full px-3.5 text-sm font-medium transition-colors duration-500`;

  return (
    <aside
      className={`relative z-20 flex h-full shrink-0 flex-col rounded-4xl border border-white/10 bg-neutral-950/90 p-3 text-white shadow-2xl backdrop-blur-xl transition-[width] duration-700 ${EASE} motion-reduce:transition-none ${
        collapsed ? "w-18" : "w-18 md:w-64"
      }`}
    >
      {/* Tombol perkecil / perbesar: menempel di tepi kanan */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={collapsed ? "Perbesar sidebar" : "Perkecil sidebar"}
        aria-expanded={!collapsed}
        className="absolute -right-3 top-8 z-30 hidden size-7 place-items-center rounded-full bg-white text-black shadow-lg transition hover:scale-110 md:grid"
      >
        <LuChevronLeft
          className={`size-4 transition-transform duration-700 ${EASE} ${
            collapsed ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Logo */}
      <div className="flex h-12 items-center gap-3 px-0">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 font-display text-lg ring-1 ring-white/10">
          {profile.shortName.slice(0, 1)}
        </span>
        <span
          className={`overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width,opacity] duration-700 ${EASE} ${labelClass}`}
        >
          {profile.shortName} Admin
        </span>
      </div>

      {/* Menu */}
      <nav aria-label="Menu admin" className="relative mt-8">
        {/* Indikator putih: satu bentuk yang meluncur ke menu aktif */}
        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 h-12 rounded-full bg-white transition-[transform,opacity] duration-700 ${EASE} motion-reduce:transition-none`}
          style={{
            transform: `translateY(${Math.max(activeIndex, 0) * 3.5}rem)`,
            opacity: activeIndex === -1 ? 0 : 1,
          }}
        />

        <ul className="relative z-10 flex flex-col gap-2">
          {adminNav.map(({ label, href, Icon }, index) => (
            <li key={href}>
              <Link
                href={href}
                title={label}
                aria-current={index === activeIndex ? "page" : undefined}
                className={`${itemBase} ${
                  index === activeIndex
                    ? "text-black"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <Icon aria-hidden className="size-5 shrink-0" />
                <span
                  className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-700 ${EASE} ${labelClass}`}
                >
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Keluar */}
      <form action={logout} className="mt-auto">
        <button
          type="submit"
          title="Keluar"
          className={`${itemBase} text-white/70 hover:bg-white/10 hover:text-white`}
        >
          <LuLogOut aria-hidden className="size-5 shrink-0" />
          <span
            className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-700 ${EASE} ${labelClass}`}
          >
            Keluar
          </span>
        </button>
      </form>
    </aside>
  );
}