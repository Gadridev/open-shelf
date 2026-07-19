import Link from "next/link";
import {  CATEGORY_SPINE } from "@/libt/mock-data";
import StatusStamp from "@/components/StatusStamp";
import BookDetailActions from "@/components/BookDetailActions";
import mongoose from "mongoose";
import { notFound } from "next/navigation";
import connectDB from "@/lib/db";
import Book from "../../../../models/Books";
import { Book as BookType } from "@/libt/types";

export default async function BookDetailPage({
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
  const books: BookType = {
    _id: book._id.toString(),
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    category: book.category,
    publicationYear: book.publicationYear,
    description: book.description,
    available: book.available,
    createdAt: book.createdAt,
    updatedAt: book.updatedAt,
  };
  console.log(books)

  if (!books) {
    return (
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-rust mb-3">
          Erreur 404
        </p>
        <h1 className="font-display text-3xl text-ink mb-3">
          Livre introuvable
        </h1>
        <p className="font-body text-ink-soft mb-6">
          Cette fiche n&apos;existe pas ou a été retirée du catalogue.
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

  const spine = CATEGORY_SPINE[books.category] ?? "#46543c";

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-14">
      <Link
        href="/"
        className="inline-block font-mono text-xs uppercase tracking-[0.15em] text-ink-soft hover:text-ink mb-6"
      >
        ← Retour au catalogue
      </Link>

      <article className="relative bg-card border border-line rounded-sm shadow-[5px_5px_0_0_rgba(30,42,34,0.08)] overflow-hidden">
        <div
          className="h-2.5 w-full"
          style={{ backgroundColor: spine }}
          aria-hidden
        />

        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">
                {books.category} · Fiche N°{books._id.padStart(3, "0")}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl text-forest leading-tight">
                {books.title}
              </h1>
              <p className="font-body text-lg text-ink-soft mt-2">
                {books.author}
              </p>
            </div>
            <StatusStamp
              available={books.available}
              className="text-base shrink-0"
            />
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 py-6 border-y border-line font-body text-sm">
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft mb-1">
                ISBN
              </dt>
              <dd className="font-mono text-ink">{books.isbn}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft mb-1">
                Année
              </dt>
              <dd className="font-mono text-ink">{books.publicationYear}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft mb-1">
                Catégorie
              </dt>
              <dd className="text-ink">{books.category}</dd>
            </div>
          </dl>

          <div className="py-6">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft mb-2">
              Description
            </p>
            <p className="font-body text-ink leading-relaxed">
              {books.description}
            </p>
          </div>

          <BookDetailActions book={books} />
        </div>
      </article>
    </div>
  );
}
