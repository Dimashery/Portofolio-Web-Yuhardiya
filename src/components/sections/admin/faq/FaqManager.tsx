"use client";

import { useMemo, useState } from "react";
import {
  LuArrowDown,
  LuArrowUp,
  LuPencil,
  LuPlus,
  LuSearch,
  LuTrash2,
} from "react-icons/lu";
import { Modal } from "@/components/admin/Modal";
import type { FaqItem } from "@/types";
import { FaqForm } from "./FaqForm";

type FaqEntry = FaqItem & { id: string };

const iconButton =
  "grid size-9 place-items-center rounded-full bg-white/80 text-neutral-700 ring-1 ring-black/10 transition hover:bg-neutral-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white/80 disabled:hover:text-neutral-700";

const pad = (n: number) => String(n).padStart(2, "0");

export function FaqManager({ initialItems }: { initialItems: FaqItem[] }) {
  // Sementara di memori browser. Nanti diganti Server Action + database
  const [items, setItems] = useState<FaqEntry[]>(() =>
    initialItems.map((item) => ({ ...item, id: crypto.randomUUID() })),
  );
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<FaqEntry | "new" | null>(null);
  const [toDelete, setToDelete] = useState<FaqEntry | null>(null);

  const isSearching = query.trim() !== "";

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return items;
    return items.filter((item) =>
      `${item.question} ${item.answer}`.toLowerCase().includes(keyword),
    );
  }, [items, query]);

  const handleSave = (values: FaqItem) => {
    if (editing === "new") {
      setItems((current) => [...current, { ...values, id: crypto.randomUUID() }]); // baru di urutan akhir
    } else if (editing) {
      const id = editing.id;
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, ...values } : item)),
      );
    }
    setEditing(null);
  };

  const handleDelete = () => {
    if (!toDelete) return;
    setItems((current) => current.filter((item) => item.id !== toDelete.id));
    setToDelete(null);
  };

  const move = (id: string, direction: -1 | 1) => {
    setItems((current) => {
      const from = current.findIndex((item) => item.id === id);
      const to = from + direction;
      if (from === -1 || to < 0 || to >= current.length) return current;

      const next = [...current];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  };

  return (
    <>
      <p className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-100/60 px-4 py-3 text-xs text-amber-900">
        Mode desain: perubahan hanya tampil di layar ini dan hilang saat halaman dimuat ulang.
        Penyimpanan permanen menyusul di tahap backend.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <LuSearch aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <label htmlFor="search-faq" className="sr-only">Cari FAQ</label>
          <input
            id="search-faq"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari pertanyaan atau jawaban…"
            className="w-full rounded-full bg-white/70 py-2.5 pl-11 pr-4 text-sm outline-none ring-1 ring-black/10 transition placeholder:text-neutral-400 focus:ring-black/40"
          />
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-sm text-neutral-500">
            {visible.length} dari {items.length} FAQ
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

      {isSearching && (
        <p className="mt-3 text-xs text-neutral-500">
          Ubah urutan dinonaktifkan saat pencarian aktif.
        </p>
      )}

      {visible.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-black/20 p-12 text-center text-sm text-neutral-500">
          {items.length === 0
            ? "Belum ada FAQ. Klik “Tambah” untuk memulai."
            : "Tidak ada FAQ yang cocok dengan pencarian."}
        </div>
      ) : (
        <ol className="mt-6 space-y-3">
          {visible.map((item, index) => {
            const position = items.findIndex((entry) => entry.id === item.id);

            return (
              <li
                key={item.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="animate-fade-up rounded-3xl border border-white/70 bg-white/60 p-5 shadow-sm backdrop-blur-xl transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/80 hover:shadow-lg motion-reduce:animate-none"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <span className="font-display text-2xl leading-none text-neutral-300 tabular-nums">
                    {pad(position + 1)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold leading-snug">{item.question}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                      {item.answer}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      aria-label={`Naikkan urutan: ${item.question}`}
                      disabled={isSearching || position === 0}
                      onClick={() => move(item.id, -1)}
                      className={iconButton}
                    >
                      <LuArrowUp aria-hidden />
                    </button>
                    <button
                      type="button"
                      aria-label={`Turunkan urutan: ${item.question}`}
                      disabled={isSearching || position === items.length - 1}
                      onClick={() => move(item.id, 1)}
                      className={iconButton}
                    >
                      <LuArrowDown aria-hidden />
                    </button>
                    <button type="button" aria-label={`Edit: ${item.question}`} onClick={() => setEditing(item)} className={iconButton}>
                      <LuPencil aria-hidden />
                    </button>
                    <button type="button" aria-label={`Hapus: ${item.question}`} onClick={() => setToDelete(item)} className={iconButton}>
                      <LuTrash2 aria-hidden />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {editing && (
        <Modal
          title={editing === "new" ? "Tambah FAQ" : "Edit FAQ"}
          onClose={() => setEditing(null)}
        >
          <FaqForm
            faq={editing === "new" ? null : editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {toDelete && (
        <Modal title="Hapus FAQ?" onClose={() => setToDelete(null)}>
          <p className="text-sm text-neutral-600">
            &quot;{toDelete.question}&quot; akan dihapus dari daftar.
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