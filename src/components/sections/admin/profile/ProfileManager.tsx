"use client";

import { useEffect, useState, type ReactNode } from "react";
import { LuCheck, LuPlus, LuTrash2 } from "react-icons/lu";
import type { Profile, SocialLink } from "@/types";

/* Di form, tiap sosial media diberi id sementara agar key React stabil */
type SocialDraft = SocialLink & { id: string };
type Draft = Omit<Profile, "socials"> & { socials: SocialDraft[] };

type FieldErrors = Partial<Record<Exclude<keyof Profile, "socials">, string>>;
type SocialErrors = Record<string, { label?: string; url?: string }>;

const MAX_SOCIALS = 8;

const toDraft = (profile: Profile): Draft => ({
  ...profile,
  socials: profile.socials.map((s) => ({ ...s, id: crypto.randomUUID() })),
});

const toProfile = (draft: Draft): Profile => ({
  ...draft,
  socials: draft.socials.map(({ label, url }) => ({ label, url })),
});

const fieldClass =
  "w-full rounded-2xl bg-white/70 px-4 py-3 text-sm outline-none ring-1 ring-black/10 transition placeholder:text-neutral-400 focus:ring-black/40";
const labelClass = "mb-1.5 block text-xs font-medium text-neutral-700";
const errorClass = "mt-1 text-xs text-red-600";
const cardClass =
  "rounded-3xl border border-white/70 bg-white/60 p-5 shadow-sm backdrop-blur-xl md:p-6";

function validate(values: Profile) {
  const errors: FieldErrors = {};
  const socialErrors: SocialErrors = {};

  if (values.name.length < 2 || values.name.length > 60) errors.name = "Nama 2 sampai 60 karakter.";
  if (values.shortName.length < 1 || values.shortName.length > 12)
    errors.shortName = "Nama singkat 1 sampai 12 karakter.";
  if (values.role.length < 2 || values.role.length > 60) errors.role = "Peran 2 sampai 60 karakter.";
  if (values.tagline.length < 5 || values.tagline.length > 100)
    errors.tagline = "Tagline 5 sampai 100 karakter.";
  if (values.summary.length < 10 || values.summary.length > 200)
    errors.summary = "Ringkasan 10 sampai 200 karakter.";
  if (values.about.length < 20 || values.about.length > 600)
    errors.about = "Tentang saya 20 sampai 600 karakter.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Format email tidak valid.";

  return { errors, socialErrors };
}

export function ProfileManager({ initialProfile }: { initialProfile: Profile }) {
  // Sementara di memori browser. Nanti diganti Server Action + database
  const [saved, setSaved] = useState<Profile>(initialProfile);
  const [draft, setDraft] = useState<Draft>(() => toDraft(initialProfile));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [socialErrors, setSocialErrors] = useState<SocialErrors>({});
  const [notice, setNotice] = useState(false);

  const dirty = JSON.stringify(toProfile(draft)) !== JSON.stringify(saved);

  // Pesan "tersimpan" hilang sendiri setelah 3 detik
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(false), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const setField = (key: Exclude<keyof Profile, "socials">, value: string) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const setSocial = (id: string, key: "label" | "url", value: string) =>
    setDraft((current) => ({
      ...current,
      socials: current.socials.map((s) => (s.id === id ? { ...s, [key]: value } : s)),
    }));

  const addSocial = () =>
    setDraft((current) => ({
      ...current,
      socials: [...current.socials, { id: crypto.randomUUID(), label: "", url: "" }],
    }));

  const removeSocial = (id: string) =>
    setDraft((current) => ({
      ...current,
      socials: current.socials.filter((s) => s.id !== id),
    }));

  const handleReset = () => {
    setDraft(toDraft(saved));
    setErrors({});
    setSocialErrors({});
  };

  const handleSave = () => {
    const trimmed: Draft = {
      ...draft,
      name: draft.name.trim(),
      shortName: draft.shortName.trim(),
      role: draft.role.trim(),
      tagline: draft.tagline.trim(),
      summary: draft.summary.trim(),
      about: draft.about.trim(),
      email: draft.email.trim(),
      socials: draft.socials.map((s) => ({ ...s, label: s.label.trim(), url: s.url.trim() })),
    };

    const { errors: found } = validate(toProfile(trimmed));

    const foundSocial: SocialErrors = {};
    trimmed.socials.forEach((s) => {
      const problem: { label?: string; url?: string } = {};
      if (s.label.length < 2 || s.label.length > 30) problem.label = "2 sampai 30 karakter.";
      if (!/^https?:\/\//.test(s.url) || !URL.canParse(s.url))
        problem.url = "Harus diawali http:// atau https://";
      if (problem.label || problem.url) foundSocial[s.id] = problem;
    });

    setErrors(found);
    setSocialErrors(foundSocial);
    if (Object.keys(found).length > 0 || Object.keys(foundSocial).length > 0) return;

    setDraft(trimmed);
    setSaved(toProfile(trimmed));
    setNotice(true);
  };

  return (
    <>
      <p className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-100/60 px-4 py-3 text-xs text-amber-900">
        Mode desain: perubahan hanya tampil di layar ini dan hilang saat halaman dimuat ulang.
        Penyimpanan permanen menyusul di tahap backend.
      </p>

      <div className="grid items-start gap-6 xl:grid-cols-12">
        {/* ===== Form ===== */}
        <div className="space-y-5 xl:col-span-7">
          <div className={cardClass}>
            <h2 className="mb-4 font-semibold">Identitas</h2>
            <div className="space-y-4">
              <Field id="name" label="Nama lengkap" error={errors.name}>
                <input id="name" value={draft.name} onChange={(e) => setField("name", e.target.value)} className={fieldClass} placeholder="Nama lengkap Anda" />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="shortName" label="Nama singkat (tulisan besar & logo)" error={errors.shortName}>
                  <input id="shortName" value={draft.shortName} maxLength={12} onChange={(e) => setField("shortName", e.target.value)} className={fieldClass} placeholder="NAMA" />
                </Field>
                <Field id="role" label="Peran / jabatan" error={errors.role}>
                  <input id="role" value={draft.role} onChange={(e) => setField("role", e.target.value)} className={fieldClass} placeholder="Frontend Developer" />
                </Field>
              </div>
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="mb-4 font-semibold">Deskripsi</h2>
            <div className="space-y-4">
              <Field id="tagline" label="Tagline (footer)" error={errors.tagline} count={`${draft.tagline.length}/100`}>
                <input id="tagline" value={draft.tagline} onChange={(e) => setField("tagline", e.target.value)} className={fieldClass} placeholder="Kalimat singkat tentang Anda" />
              </Field>
              <Field id="summary" label="Ringkasan (halaman Home)" error={errors.summary} count={`${draft.summary.length}/200`}>
                <textarea id="summary" rows={3} value={draft.summary} onChange={(e) => setField("summary", e.target.value)} className={`${fieldClass} resize-none`} />
              </Field>
              <Field id="about" label="Tentang saya" error={errors.about} count={`${draft.about.length}/600`}>
                <textarea id="about" rows={5} value={draft.about} onChange={(e) => setField("about", e.target.value)} className={`${fieldClass} resize-none`} />
              </Field>
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="mb-4 font-semibold">Kontak & Sosial Media</h2>

            <Field id="email" label="Email" error={errors.email}>
              <input id="email" type="email" value={draft.email} onChange={(e) => setField("email", e.target.value)} className={fieldClass} placeholder="email@anda.com" />
            </Field>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-xs font-medium text-neutral-700">
                Sosial media ({draft.socials.length}/{MAX_SOCIALS})
              </p>
              <button
                type="button"
                onClick={addSocial}
                disabled={draft.socials.length >= MAX_SOCIALS}
                className="flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-2 text-xs ring-1 ring-black/10 transition hover:bg-neutral-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <LuPlus aria-hidden /> Tambah
              </button>
            </div>

            {draft.socials.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-black/20 p-5 text-center text-xs text-neutral-500">
                Belum ada sosial media.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {draft.socials.map((social, index) => (
                  <li key={social.id} className="rounded-2xl bg-white/50 p-3 ring-1 ring-black/5">
                    <div className="grid gap-3 sm:grid-cols-[10rem_1fr_auto] sm:items-start">
                      <div>
                        <label htmlFor={`label-${social.id}`} className="sr-only">Nama platform {index + 1}</label>
                        <input id={`label-${social.id}`} value={social.label} onChange={(e) => setSocial(social.id, "label", e.target.value)} className={fieldClass} placeholder="GitHub" />
                        {socialErrors[social.id]?.label && <p role="alert" className={errorClass}>{socialErrors[social.id]?.label}</p>}
                      </div>
                      <div>
                        <label htmlFor={`url-${social.id}`} className="sr-only">URL {index + 1}</label>
                        <input id={`url-${social.id}`} value={social.url} onChange={(e) => setSocial(social.id, "url", e.target.value)} className={fieldClass} placeholder="https://github.com/username" />
                        {socialErrors[social.id]?.url && <p role="alert" className={errorClass}>{socialErrors[social.id]?.url}</p>}
                      </div>
                      <button
                        type="button"
                        aria-label={`Hapus ${social.label || `sosial media ${index + 1}`}`}
                        onClick={() => removeSocial(social.id)}
                        className="grid size-11 place-items-center rounded-full bg-white/80 text-neutral-700 ring-1 ring-black/10 transition hover:bg-red-600 hover:text-white"
                      >
                        <LuTrash2 aria-hidden />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* ===== Pratinjau langsung ===== */}
        <aside className="xl:sticky xl:top-6 xl:col-span-5" aria-label="Pratinjau profil">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-neutral-500">Pratinjau</p>
          <div className="overflow-hidden rounded-3xl bg-neutral-950 p-6 text-white shadow-xl md:p-8">
            <p className="wrap-break-word font-display text-6xl uppercase leading-none tracking-tight md:text-7xl">
              {draft.shortName || "—"}
            </p>
            <p className="mt-6 text-lg font-medium">{draft.name || "Nama lengkap"}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-red-500">{draft.role || "Peran"}</p>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{draft.summary || "Ringkasan akan tampil di sini."}</p>

            <hr className="my-6 border-white/10" />

            <p className="text-xs uppercase tracking-wider text-white/60">{draft.tagline || "Tagline"}</p>
            <p className="mt-3 break-all text-sm">{draft.email || "email"}</p>
            {draft.socials.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {draft.socials.map((s) => (
                  <li key={s.id} className="rounded-full border border-white/25 px-3 py-1 text-xs">
                    {s.label || "—"}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>

      {/* ===== Bilah simpan (menempel di bawah saat di-scroll) ===== */}
      <div className="sticky bottom-0 z-20 mt-6 -mx-6 px-6 pb-4 md:-mx-10 md:px-10">
        <div className="flex flex-col gap-3 rounded-full border border-white/70 bg-white/80 py-3 pl-6 pr-3 shadow-lg backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <p role="status" className="flex items-center gap-2 text-sm">
            {notice ? (
              <>
                <LuCheck aria-hidden className="text-emerald-600" />
                <span className="text-emerald-700">Tersimpan (simulasi)</span>
              </>
            ) : dirty ? (
              <>
                <span aria-hidden className="size-2 rounded-full bg-amber-500" />
                <span className="text-neutral-700">Ada perubahan yang belum disimpan</span>
              </>
            ) : (
              <span className="text-neutral-500">Tidak ada perubahan</span>
            )}
          </p>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={handleReset} disabled={!dirty} className="rounded-full px-5 py-2.5 text-sm text-neutral-600 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-40">
              Reset
            </button>
            <button type="button" onClick={handleSave} disabled={!dirty} className="rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40">
              Simpan
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* Pembungkus kecil: label + isi + pesan error + penghitung karakter */
function Field({
  id,
  label,
  error,
  count,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  count?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      {children}
      {(error || count) && (
        <div className="mt-1 flex justify-between gap-3">
          {error ? <p role="alert" className="text-xs text-red-600">{error}</p> : <span />}
          {count && <span className="text-[0.7rem] tabular-nums text-neutral-400">{count}</span>}
        </div>
      )}
    </div>
  );
}