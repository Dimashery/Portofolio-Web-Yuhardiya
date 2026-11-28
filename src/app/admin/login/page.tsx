import type { Metadata } from "next";
import { LoginSection } from "@/components/sections/admin/LoginSection";

export const metadata: Metadata = {
  title: "Login",
};

export default function AdminLoginPage() {
  return <LoginSection />;
}