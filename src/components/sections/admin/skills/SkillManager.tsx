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
import type { SkillGroup } from "@/types";
import { SkillForm } from "./SkillForm";

type SkillEntry = SkillGroup & { id: string };

const iconButton =
  "grid size-9 place-items-center rounded-full bg-white/80 text-neutral-700 ring-1 ring-black/10 transition hover:bg-neutral-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white/80 disabled:hover:text-neutral-700";

const pad = (n: number) => String(n).padStart(2, "0");

export function SkillManager({ initialItems }: { initialItems: SkillGroup[] }) {
  // Sementara di memori browser. Nanti diganti Server Action + database
  const [groups, setGroups] = useState<SkillEntry[]>(() =>
    initialItems.map((group) => ({ ...group, id: crypto.randomUUID() })),
  );
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<SkillEntry | "new" | null>(null);
  const [toDelete, setToDelete] = useState<SkillEntry | null>(null);

  const isSearching = query.trim() !== "";
  const totalSkills = groups.reduce((sum, group) => sum + group.items.length, 0);

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return groups;
    return groups.filter((group) =>
      `${group.category} ${group.items.join(" ")}`.toLowerCase().includes(keyword),
    );
  }, [groups, query]);

  const handleSave = (values: SkillGroup) => {
    if (editing === "new") {
      setGroups((current) => [...current, { ...values, id: crypto.randomUUID() }]);
    } else if (editing) {
      const id = editing.id;
      setGroups((current) =>
        current.map((group) => (group.id === id ? { ...group, ...values } : group)),
      );
    }
    setEditing(null);
  };

  const handleDelete = () => {
    if (!toDelete) return;
    setGroups((current) => current.filter((group) => group.id !== toDelete.id));
    setToDelete(null);
  };

  const move = (id: string, direction: -1 | 1) => {
    setGroups((current) => {
      const from = current.findIndex((group) => group.id === id);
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
          <label htmlFor="search-skill" className="sr-only">Cari skill</label>
          <input
            id="search-skill"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari kategori atau skill…"
            className="w-full rounded-full bg-white/70 py-2.5 pl-11 pr-4 text-sm outline-none ring-1 ring-black/10 transition placeholder:text-neutral-400 focus:ring-black/40"
          />
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-sm text-neutral-500">
            {groups.length} kategori · {totalSkills} skill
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
          {groups.length === 0
            ? "Belum ada kategori skill. Klik “Tambah” untuk memulai."
            : "Tidak ada kategori yang cocok dengan pencarian."}
        </div>
      ) : (
        <ol className="mt-6 grid gap-5 md:grid-cols-2">
          {visible.map((group, index) => {
            const position = groups.findIndex((entry) => entry.id === group.id);

            return (
              <li
                key={group.id}
                style={{ animationDelay: `${index * 70}ms` }}
                className="flex animate-fade-up flex-col rounded-3xl border border-white/70 bg-white/60 p-5 shadow-sm backdrop-blur-xl transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:bg-white/80 hover:shadow-lg motion-reduce:animate-none"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display text-2xl leading-none text-neutral-300 tabular-nums">
                    {pad(position + 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold leading-snug">{group.category}</h3>
                    <p className="text-xs text-neutral-500">{group.items.length} skill</p>
                  </div>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full bg-neutral-950/5 px-3 py-1 text-xs">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    aria-label={`Naikkan urutan: ${group.category}`}
                    disabled={isSearching || position === 0}
                    onClick={() => move(group.id, -1)}
                    className={iconButton}
                  >
                    <LuArrowUp aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label={`Turunkan urutan: ${group.category}`}
                    disabled={isSearching || position === groups.length - 1}
                    onClick={() => move(group.id, 1)}
                    className={iconButton}
                  >
                    <LuArrowDown aria-hidden />
                  </button>
                  <button type="button" aria-label={`Edit: ${group.category}`} onClick={() => setEditing(group)} className={iconButton}>
                    <LuPencil aria-hidden />
                  </button>
                  <button type="button" aria-label={`Hapus: ${group.category}`} onClick={() => setToDelete(group)} className={iconButton}>
                    <LuTrash2 aria-hidden />
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {editing && (
        <Modal
          title={editing === "new" ? "Tambah Kategori Skill" : "Edit Kategori Skill"}
          onClose={() => setEditing(null)}
        >
          <SkillForm
            group={editing === "new" ? null : editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {toDelete && (
        <Modal title="Hapus kategori?" onClose={() => setToDelete(null)}>
          <p className="text-sm text-neutral-600">
            Kategori &quot;{toDelete.category}&quot; beserta {toDelete.items.length} skill di
            dalamnya akan dihapus dari daftar.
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