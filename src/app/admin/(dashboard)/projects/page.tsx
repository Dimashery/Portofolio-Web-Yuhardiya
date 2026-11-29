import type { Metadata } from "next";
import { verifySession } from "@/lib/auth/dal";
import { Section1ProjectAdmin } from "@/components/sections/admin/projects/Section1ProjectAdmin";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function AdminProjectsPage() {
  await verifySession(); // lapisan ke-3, tidak hanya mengandalkan layout
  return <Section1ProjectAdmin />;
}