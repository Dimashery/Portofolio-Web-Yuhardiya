import type { Metadata } from "next";
import { verifySession } from "@/lib/auth/dal";
import { Section1CertificateAdmin } from "@/components/sections/admin/certificates/Section1CertificateAdmin";

export const metadata: Metadata = {
    title: "Certificates",
};

export default async function AdminCertificatesPage() {
    await verifySession();
    return <Section1CertificateAdmin/>
}