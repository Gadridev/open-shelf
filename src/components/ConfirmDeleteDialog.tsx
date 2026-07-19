"use client";

import { Book } from "@/lib/types";

export default function ConfirmDeleteDialog({
  book,
  onCancel,
  onConfirm,
}: {
  book: Book | null;
  onCancel: () => void;
  onConfirm: (book: Book) => void;
}) {
  if (!book) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-[2px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm bg-card border border-line rounded-sm shadow-xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-rust mb-2">
          Action irréversible
        </p>
        <h2 id="confirm-delete-title" className="font-display text-xl text-ink mb-2">
          Supprimer « {book.title} » ?
        </h2>
        <p className="font-body text-sm text-ink-soft mb-6">
          Ce livre sera retiré du catalogue. Cette action ne peut pas être annulée.
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-sm text-sm font-semibold text-ink-soft hover:bg-parchment-dim transition-colors"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={() => onConfirm(book)}
            className="px-4 py-2 rounded-sm text-sm font-semibold bg-rust text-parchment hover:bg-rust/85 transition-colors"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
