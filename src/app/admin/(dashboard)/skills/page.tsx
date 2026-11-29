import type { Metadata } from "next";
import { verifySession } from "@/lib/auth/dal";
import { Section1SkillAdmin } from "@/components/sections/admin/skills/Section1SkillAdmin";

export const metadata: Metadata = {
  title: "Skills",
};

export default async function AdminSkillsPage() {
  await verifySession(); // tetap wajib di setiap halaman admin
  return <Section1SkillAdmin />;
}
