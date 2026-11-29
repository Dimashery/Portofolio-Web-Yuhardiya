import { skills } from "@/data/skills";
import { SkillManager } from "./SkillManager";

export function Section1SkillAdmin() {
  return (
    <section className="p-6 md:p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Skills</h1>
      <p className="mb-8 mt-1 max-w-xl text-sm text-neutral-500">
        Kelola kategori keahlian dan daftar skill di dalamnya: tambah, ubah, hapus, dan atur urutan.
      </p>

      <SkillManager initialItems={skills} />
    </section>
  );
}