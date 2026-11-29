"use client";

import { useEffect, useRef } from "react";

type ModalProps = {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export function Modal({ title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        // Klik di area gelap (di luar kotak) menutup dialog
        if (event.target === ref.current) ref.current?.close();
      }}
      aria-labelledby="modal-title"
      className="m-auto max-h-[90svh] w-[min(92vw,38rem)] animate-liquid-in overflow-y-auto rounded-3xl border border-white/60 bg-white/85 p-0 text-neutral-900 shadow-2xl backdrop-blur-2xl backdrop:bg-black/30 backdrop:backdrop-blur-sm motion-reduce:animate-none"
    >
      <div className="p-6 md:p-8">
        <h2 id="modal-title" className="text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </div>
    </dialog>
  );
}