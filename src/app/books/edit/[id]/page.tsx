import Link from "next/link";
import BookForm, { BookFormValues } from "@/components/BookForm";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Book from "../../../../../models/Books";
import { notFound } from "next/navigation";

export default async function EditBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    notFound();
  }

  await connectDB();

  const book = await Book.findById(id).lean();

  if (!book) {
    notFound();
  }
  console.log(book)

  const initialValues: BookFormValues = {
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    category: book.category,
    publicationYear: String(book.publicationYear),
    description: book.description,
  };


  if (!book) {
    return (
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-rust mb-3">
          Erreur 404
        </p>
        <h1 className="font-display text-3xl text-ink mb-3">Livre introuvable</h1>
        <p className="font-body text-ink-soft mb-6">
          Impossible de modifier une fiche qui n&apos;existe pas.
        </p>
        <Link
          href="/"
          className="inline-block font-semibold text-forest hover:text-forest-dark underline underline-offset-4"
        >
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-10 sm:py-14">
      <Link
        href={`/books/${book._id.toString()}`}
        className="inline-block font-mono text-xs uppercase tracking-[0.15em] text-ink-soft hover:text-ink mb-6"
      >
        ← Retour à la fiche
      </Link>

      <div className="relative bg-card border border-line rounded-sm shadow-[4px_4px_0_0_rgba(30,42,34,0.08)] p-6 sm:p-10">
        <div
          aria-hidden
          className="catalog-hole absolute left-4 top-4 h-2.5 w-2.5 rounded-full bg-parchment"
        />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-2 pl-1">
          Modifier la fiche N°{book._id.toString().padStart(3, "0")}
        </p>
        <h1 className="font-display text-3xl text-forest mb-8 pl-1">{book.title}</h1>

        <BookForm
          mode="edit"
          bookId={book._id.toString()}
          initialValues={initialValues}
        />
      </div>
    </div>
  );
}
