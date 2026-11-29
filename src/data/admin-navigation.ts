import type { IconType } from "react-icons";
import {
  LuLayoutDashboard,
  LuFolderKanban,
  LuAward,
  LuMessageCircleQuestion,
  LuWrench,
  LuUser,
} from "react-icons/lu";

export type AdminNavItem = {
  label: string;
  href: string;
  Icon: IconType;
};

export const adminNav: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", Icon: LuLayoutDashboard },
  { label: "Projects", href: "/admin/projects", Icon: LuFolderKanban },
  { label: "Certificates", href: "/admin/certificates", Icon: LuAward },
  { label: "FAQ", href: "/admin/faq", Icon: LuMessageCircleQuestion },
  { label: "Skills", href: "/admin/skills", Icon: LuWrench },
  { label: "Profile", href: "/admin/profile", Icon: LuUser },
];