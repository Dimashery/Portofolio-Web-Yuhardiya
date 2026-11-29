import type { Metadata } from "next";
import { verifySession } from "@/lib/auth/dal";
import { Section1FaqAdmin } from "@/components/sections/admin/faq/Section1FaqAdmin";

export const metadata: Metadata = {
  title: "FAQ",
};

export default async function AdminFaqPage() {
  await verifySession(); // tetap wajib di setiap halaman admin
  return <Section1FaqAdmin />;
}