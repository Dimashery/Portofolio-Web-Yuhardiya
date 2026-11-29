import type { IconType } from "react-icons";
import { LuLayoutDashboard, LuFolderKanban, LuAward, LuMessageCircleQuestion } from "react-icons/lu";

export type AdminNavItem = {
  label: string;
  href: string;
  Icon: IconType;
};

// Tambah baris baru di sini setiap kali halaman admin baru selesai dibuat
export const adminNav: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", Icon: LuLayoutDashboard },
  { label: "Projects", href: "/admin/projects", Icon: LuFolderKanban },
  { label: "Certificates", href: "/admin/certificates", Icon: LuAward },
  { label: "FAQ", href: "/admin/faq", Icon: LuMessageCircleQuestion },
];