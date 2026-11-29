import { faqs } from "@/data/contact";
import { FaqManager } from "./FaqManager";

export function Section1FaqAdmin() {
  return (
    <section className="p-6 md:p-10">
      <h1 className="text-3xl font-semibold tracking-tight">FAQ</h1>
      <p className="mb-8 mt-1 max-w-xl text-sm text-neutral-500">
        Kelola pertanyaan yang sering diajukan di halaman Contact: tambah, ubah, hapus, dan atur urutan.
      </p>

      <FaqManager initialItems={faqs} />
    </section>
  );
}