import { profile } from "@/data/profile";
import { ProfileManager } from "./ProfileManager";

export function Section1ProfileAdmin() {
  return (
    <section className="p-6 md:p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Profile</h1>
      <p className="mb-8 mt-1 max-w-xl text-sm text-neutral-500">
        Kelola identitas, deskripsi, kontak, dan sosial media yang tampil di seluruh website.
      </p>

      <ProfileManager initialProfile={profile} />
    </section>
  );
}