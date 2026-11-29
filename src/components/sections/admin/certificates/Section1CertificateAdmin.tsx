import { certificates } from "@/data/about-me";
import { CertificateManager } from './CertificateManager';

export function Section1CertificateAdmin() {
    return (
        <section className="p-6 md:p-10">
            <h1 className="text-3xl font-semibold tracking-tight">Certificate</h1>
            <p className="mb-8 mt-1 max-w-xl text-sm text-neutral-500">
                Kelola Sertifikat yang tampil dihalaman About Me: tambah, ubah, hapus.
            </p>

            <CertificateManager initialItems={certificates}/>

        </section>
    );
}