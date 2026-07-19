"use client";

import { useMemo, useState } from "react";
import { Book } from "@/libt/types";
import BookCard from "@/components/BookCard";
import SearchFilterBar, { StatusFilter } from "@/components/SearchFilterBar";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import { useRouter } from "next/navigation";
import { useDeleteBook } from "@/lib/hooks/useDelete";

export default function BooksExplorer({
  initialBooks,
}: {
  initialBooks: Book[];
}) {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("tous");
  const [pendingDelete, setPendingDelete] = useState<Book | null>(null);
  const { deleteBook} = useDeleteBook();

  const filtered = useMemo(() => {
    return books.filter((b) => {
      const matchesQuery =
        query.trim() === "" ||
        b.title.toLowerCase().includes(query.trim().toLowerCase()) ||
        b.author.toLowerCase().includes(query.trim().toLowerCase());

      const matchesFilter =
        filter === "tous" ||
        (filter === "disponible" && b.available) ||
        (filter === "emprunte" && !b.available);
      return matchesQuery && matchesFilter;
    });
  }, [books, query, filter]);


async function handleConfirmDelete(book: Book) {
  const success = await deleteBook(book._id);
  if (success) {
    setBooks((prev) => prev.filter((b) => b._id !== book._id));
    setPendingDelete(null);
  }
}

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 sm:py-14">
      <section className="mb-12 border-b-2 border-line pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-3">
          Catalogue général
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-forest leading-tight max-w-2xl">
          Le Cabinet de Lecture
        </h1>
        <p className="font-body text-base sm:text-lg text-ink-soft mt-4 max-w-xl">
          Un fonds de plusieurs centaines d&apos;ouvrages, classés et tamponnés
          comme au temps des fiches cartonnées — romans, essais, poésie et
          bandes dessinées, à emprunter ou à consulter sur place.
        </p>
      </section>

      <SearchFilterBar
        query={query}
        onQueryChange={setQuery}
        filter={filter}
        onFilterChange={setFilter}
        resultCount={filtered.length}
      />

      {filtered.length === 0 ? (
        <div className="border border-dashed border-line rounded-sm py-16 text-center">
          <p className="font-display text-xl text-ink mb-1">
            Aucun ouvrage trouvé
          </p>
          <p className="font-body text-sm text-ink-soft">
            Essayez un autre titre, un autre auteur, ou changez de filtre.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              onRequestDelete={setPendingDelete}
            />
          ))}
        </div>
      )}

      <ConfirmDeleteDialog
        book={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
