
import type { Metadata } from "next";
import { verifySession } from "@/lib/auth/dal";
import { Section1ProfileAdmin } from "@/components/sections/admin/profile/Section1ProfileAdmin";

export const metadata: Metadata = {
  title: "Profile",
};

export default async function AdminProfilePage() {
  await verifySession(); // tetap wajib di setiap halaman admin
  return <Section1ProfileAdmin />;
}