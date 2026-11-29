"use client";

import { useState, type FormEvent } from "react";
import type { Certificate } from "@/types";


type CertificateFormProps = {
  certificate: Certificate | null; //null = tambah baru
  onSave: (certificate: Certificate) => void;
  onCancel: () => void;
};

type Errors = Partial<Record<keyof Omit<Certificate, "id">, string>>;

const fieldClass =
  "w-full rounded-2xl bg-white/70 px-4 py-3 text-ts outline-none ring-1 ring-black/70 transition placeholder:text-neutral-400 focus:ring-black/40";
const labelClass = "mb-1.5 block text-xs font-medium text-neutral-700";
const errorClass = "mt-1 text-xs text-red-600";

function validate(values: Omit<Certificate, "id">): Errors {
  const errors: Errors = {};

  if (values.title.length < 2 || values.title.length > 100)
    errors.title = "Judul 2 sampai 100 karakter";
  if (values.issuer.length < 2 || values.issuer.length > 100)
    errors.issuer = "Penerbit 2 sampai 100 karakter";
  if (!/^(19|20)\d{2}$/.test(values.year))
    errors.year = "Tulis 4 digit tahun, contoh: 2025";
  if (values.description.length < 10 || values.description.length > 300)
    errors.description = "Deskripsi 10 sampai 300 karakter";
  if (!/^\/(?!\/)\S+\.(jpg|jpeg|png|webp)$/i.test(values.thumbnail))
    errors.thumbnail = "Harus diawali / dan berakhir .jpg/.png/.webp";
  if (!/^\/(?!\/)\S+\.pdf$/i.test(values.pdf))
    errors.pdf = "Harus diawali / dan berakhir .pdf";

  return errors;
}

export function CertificateForm({
  certificate,
  onSave,
  onCancel,
}: CertificateFormProps) {
  const [errors, setErrors] = useState<Errors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();

    const values = {
      title: read("title"),
      issuer: read("issuer"),
      year: read("year"),
      description: read("description"),
      thumbnail: read("thumbnail"),
      pdf: read("pdf"),
    };

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({
      id: certificate?.id ?? `cert-${crypto.randomUUID().slice(0, 8)}`,
      ...values,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="title" className={labelClass}>
          Judul sertifikat
        </label>
        <input
          id="title"
          name="title"
          defaultValue={certificate?.title}
          className={fieldClass}
          placeholder="Ketua Panitia ITCB"
        />
        {errors.title && (
          <p role="alert" className={errorClass}>
            {errors.title}
          </p>
        )}
      </div>

      <div className="sm:grid-cols-3 grid gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="issuer" className={labelClass}>
            Penerbit
          </label>
          <input
            id="issuer"
            name="issuer"
            defaultValue={certificate?.issuer}
            className={fieldClass}
            placeholder="Nama Penyelenggara"
          />
          {errors.issuer && (
            <p role="alert" className={errorClass}>
              {errors.issuer}
            </p>
          )}
        </div>
        <div className="sm: col-span-1">
          <label htmlFor="year" className={labelClass}>
            Tahun
          </label>
          <input
            id="year"
            name="year"
            inputMode="numeric"
            maxLength={4}
            defaultValue={certificate?.year}
            className={fieldClass}
            placeholder="2025"
          />
          {errors.year && (
            <p role="alert" className={errorClass}>
              {errors.year}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Deskripsi
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={certificate?.description}
          className={`${fieldClass} resize-none`}
          placeholder="Sertifikat atas peran atau pencapaian apa"
        />
        {errors.title && (
          <p role="alert" className={errorClass}>
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="thumbnail" className={labelClass}>
          Path Gambar Preview
        </label>
        <input
          id="thumbnail"
          name="thumbnail"
          defaultValue={certificate?.thumbnail}
          className={fieldClass}
          placeholder="/images/certificates/itcb.jpg"
        />
        {errors.thumbnail && (
          <p role="alert" className={errorClass}>
            {errors.thumbnail}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="pdf" className={labelClass}>
          Path file PDF
        </label>
        <input
          id="pdf"
          name="pdf"
          defaultValue={certificate?.pdf}
          className={fieldClass}
          placeholder="/pdf/nama-file.pdf"
        />
        {errors.pdf && (
          <p role="alert" className={errorClass}>
            {errors.pdf}
          </p>
        )}
        <p className="mt-1 text-[0.7rem] text-neutral-500">
          File harus sudah ada di folder public. Tulis tanpa kata
          &quot;public&quot;. Upload file menyusul di tahap backend.
        </p>
      </div>

      <div className=" flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="rounded-full px-5 py-2.5 text-sm text-neutral-600 transition hover:bg-black/5">
            Batal
        </button>

        <button type="submit" className="rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800">
            Simpan
        </button>

      </div>
    </form>
  );
}
