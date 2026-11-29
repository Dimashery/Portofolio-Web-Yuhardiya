"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { LuX } from "react-icons/lu";
import type { SkillGroup } from "@/types";

type SkillFormProps = {
  group: SkillGroup | null; // null = tambah baru
  onSave: (values: SkillGroup) => void;
  onCancel: () => void;
};

type Errors = { category?: string; items?: string };

const fieldClass =
  "w-full rounded-2xl bg-white/70 px-4 py-3 text-sm outline-none ring-1 ring-black/10 transition placeholder:text-neutral-400 focus:ring-black/40";
const labelClass = "mb-1.5 block text-xs font-medium text-neutral-700";
const errorClass = "mt-1 text-xs text-red-600";

const MAX_ITEMS = 20;
const ITEM_MAX = 30;

export function SkillForm({ group, onSave, onCancel }: SkillFormProps) {
  const [category, setCategory] = useState(group?.category ?? "");
  const [items, setItems] = useState<string[]>(group?.items ?? []);
  const [draft, setDraft] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [itemNotice, setItemNotice] = useState<string>();

  const addItem = () => {
    const value = draft.trim();
    if (!value) return;

    if (value.length > ITEM_MAX) {
      setItemNotice(`Maksimal ${ITEM_MAX} karakter per skill.`);
      return;
    }
    if (items.length >= MAX_ITEMS) {
      setItemNotice(`Maksimal ${MAX_ITEMS} skill per kategori.`);
      return;
    }
    if (items.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setItemNotice(`"${value}" sudah ada.`);
      return;
    }

    setItems((current) => [...current, value]);
    setDraft("");
    setItemNotice(undefined);
  };

  const removeItem = (target: string) => {
    setItems((current) => current.filter((item) => item !== target));
    setItemNotice(undefined);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      // Enter menambah chip, bukan mengirim form
      event.preventDefault();
      addItem();
    } else if (event.key === "Backspace" && draft === "" && items.length > 0) {
      // Backspace di kolom kosong menghapus chip terakhir
      setItems((current) => current.slice(0, -1));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = category.trim();
    const found: Errors = {};

    if (trimmed.length < 2 || trimmed.length > 40)
      found.category = "Nama kategori 2 sampai 40 karakter.";
    if (items.length === 0) found.items = "Isi minimal 1 skill.";

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({ category: trimmed, items });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="category" className={labelClass}>Nama kategori</label>
        <input
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className={fieldClass}
          placeholder="Frontend"
        />
        {errors.category && <p role="alert" className={errorClass}>{errors.category}</p>}
      </div>

      <div>
        <label htmlFor="skill-draft" className={labelClass}>
          Skill ({items.length}/{MAX_ITEMS})
        </label>

        {items.length > 0 && (
          <ul className="mb-3 flex flex-wrap gap-2">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 rounded-full bg-neutral-950 py-1 pl-3.5 pr-1.5 text-xs text-white"
              >
                {item}
                <button
                  type="button"
                  aria-label={`Hapus skill ${item}`}
                  onClick={() => removeItem(item)}
                  className="grid size-5 place-items-center rounded-full bg-white/15 transition hover:bg-white hover:text-black"
                >
                  <LuX aria-hidden className="size-3" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex gap-2">
          <input
            id="skill-draft"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            className={fieldClass}
            placeholder="Ketik nama skill lalu tekan Enter"
          />
          <button
            type="button"
            onClick={addItem}
            className="shrink-0 rounded-2xl bg-white/80 px-4 text-sm ring-1 ring-black/10 transition hover:bg-neutral-950 hover:text-white"
          >
            Tambah
          </button>
        </div>

        {itemNotice && <p role="alert" className={errorClass}>{itemNotice}</p>}
        {errors.items && <p role="alert" className={errorClass}>{errors.items}</p>}
        <p className="mt-1 text-[0.7rem] text-neutral-500">
          Tekan Enter untuk menambah. Backspace pada kolom kosong menghapus skill terakhir.
        </p>
      </div>

      <div className="flex justify-end gap-3 pt-2">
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