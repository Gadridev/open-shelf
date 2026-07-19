"use client";

import { useState } from "react";
import {useRouter } from "next/navigation";
import Link from "next/link";
import { Book } from "@/libt/types";
import ConfirmDeleteDialog from "./ConfirmDeleteDialog";
import { useDeleteBook } from "@/lib/hooks/useDelete";

export default function BookDetailActions({ book }: { book: Book }) {
  const router = useRouter();
  const [pendingDelete, setPendingDelete] = useState<Book | null>(null);
  const { deleteBook } = useDeleteBook();
 async function handleConfirmDelete() {
  const success = await deleteBook(book._id);
  if (success) {
    router.push("/");
  }
}

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={`/books/edit/${book._id.toString()}`}
        className="rounded-sm bg-brass hover:bg-brass-light text-forest-dark font-semibold px-4 py-2 text-sm transition-colors"
      >
        Modifier
      </Link>
      <button
        type="button"
        onClick={handleConfirmDelete}
        className="rounded-sm border border-rust text-rust hover:bg-rust hover:text-parchment font-semibold px-4 py-2 text-sm transition-colors"
      >
        Supprimer
      </button>

      <ConfirmDeleteDialog
        book={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}