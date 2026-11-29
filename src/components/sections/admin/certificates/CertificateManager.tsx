"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { LuExternalLink, LuPencil, LuPlus, LuSearch, LuTrash2 } from "react-icons/lu";
import { Modal } from "@/components/admin/Modal";
import type { Certificate } from "@/types";
import { CertificateForm } from "./CertificatesForm";

const iconButton =
  "grid size-9 place-items-center rounded-full bg-white/80 text-neutral-700 ring-1 ring-black/10 transition hover:bg-neutral-950 hover:text-white";

export function CertificateManager({ initialItems }: { initialItems: Certificate[] }) {
  // Sementara disimpan di memori browser. Nanti diganti Server Action + database
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Certificate | "new" | null>(null);
  const [toDelete, setToDelete] = useState<Certificate | null>(null);

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return items;
    return items.filter((item) =>
      [item.title, item.issuer, item.year].some((text) =>
        text.toLowerCase().includes(keyword),
      ),
    );
  }, [items, query]);

  const handleSave = (certificate: Certificate) => {
    setItems((current) =>
      current.some((item) => item.id === certificate.id)
        ? current.map((item) => (item.id === certificate.id ? certificate : item))
        : [certificate, ...current], // item baru tampil paling atas
    );
    setEditing(null);
  };

  const handleDelete = () => {
    if (!toDelete) return;
    setItems((current) => current.filter((item) => item.id !== toDelete.id));
    setToDelete(null);
  };

  return (
    <>
      {/* Catatan mode desain */}
      <p className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-100/60 px-4 py-3 text-xs text-amber-900">
        Mode desain: perubahan hanya tampil di layar ini dan hilang saat halaman dimuat ulang.
        Penyimpanan permanen menyusul di tahap backend.
      </p>

      {/* Baris atas: pencarian + tombol tambah */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <LuSearch aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <label htmlFor="search" className="sr-only">Cari sertifikat</label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari judul, penerbit, tahun…"
            className="w-full rounded-full bg-white/70 py-2.5 pl-11 pr-4 text-sm outline-none ring-1 ring-black/10 transition placeholder:text-neutral-400 focus:ring-black/40"
          />
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-sm text-neutral-500">
            {visible.length} dari {items.length} sertifikat
          </p>
          <button
            type="button"
            onClick={() => setEditing("new")}
            className="flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            <LuPlus aria-hidden /> Tambah
          </button>
        </div>
      </div>

      {/* Daftar kartu */}
      {visible.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-black/20 p-12 text-center text-sm text-neutral-500">
          {items.length === 0
            ? "Belum ada sertifikat. Klik “Tambah” untuk memulai."
            : "Tidak ada sertifikat yang cocok dengan pencarian."}
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item, index) => (
            <li
              key={item.id}
              style={{ animationDelay: `${index * 70}ms` }}
              className="animate-fade-up overflow-hidden rounded-3xl border border-white/70 bg-white/60 shadow-sm backdrop-blur-xl transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:bg-white/80 hover:shadow-lg motion-reduce:animate-none"
            >
              <div className="relative aspect-4/3 bg-neutral-200">
                <Image
                  src={item.thumbnail}
                  alt={`Preview ${item.title}`}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-top"
                />
                <span className="absolute left-3 top-3 rounded-full bg-neutral-950/80 px-3 py-1 text-xs tabular-nums text-white backdrop-blur">
                  {item.year}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-semibold leading-snug">{item.title}</h3>
                <p className="mt-0.5 text-xs text-neutral-500">{item.issuer}</p>
                <p className="mt-3 line-clamp-2 text-sm text-neutral-500">{item.description}</p>

                <div className="mt-5 flex items-center justify-between">
                  <a
                    href={item.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline"
                  >
                    Buka PDF <LuExternalLink aria-hidden />
                  </a>

                  <div className="flex gap-2">
                    <button type="button" aria-label={`Edit ${item.title}`} onClick={() => setEditing(item)} className={iconButton}>
                      <LuPencil aria-hidden />
                    </button>
                    <button type="button" aria-label={`Hapus ${item.title}`} onClick={() => setToDelete(item)} className={iconButton}>
                      <LuTrash2 aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Dialog tambah / edit */}
      {editing && (
        <Modal
          title={editing === "new" ? "Tambah Sertifikat" : "Edit Sertifikat"}
          onClose={() => setEditing(null)}
        >
          <CertificateForm
            certificate={editing === "new" ? null : editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {/* Dialog konfirmasi hapus */}
      {toDelete && (
        <Modal title="Hapus sertifikat?" onClose={() => setToDelete(null)}>
          <p className="text-sm text-neutral-600">
            &quot;{toDelete.title}&quot; akan dihapus dari daftar.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => setToDelete(null)} className="rounded-full px-5 py-2.5 text-sm text-neutral-600 transition hover:bg-black/5">
              Batal
            </button>
            <button type="button" onClick={handleDelete} className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-red-700">
              Hapus
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}