import Link from "next/link";
import { Book } from "@/libt/types";
import { CATEGORY_SPINE } from "@/libt/mock-data";
import StatusStamp from "./StatusStamp";

export default function BookCard({
  book,
  onRequestDelete,
}: {
  book: Book;
  onRequestDelete: (book: Book) => void;
}) {
  const spine = CATEGORY_SPINE[book.category] ?? "#46543c";
  console.log(book);
  

  return (
    <article className="relative bg-card border border-line rounded-sm shadow-[3px_3px_0_0_rgba(30,42,34,0.08)] flex flex-col">
      <div
        aria-hidden
        className="absolute -left-[3px] top-4 h-8 w-2 rounded-sm"
        style={{ backgroundColor: spine }}
      />
      <div
        aria-hidden
        className="catalog-hole absolute left-3 top-3 h-2.5 w-2.5 rounded-full bg-parchment"
      />

      <div className="p-4 sm:p-5 pt-7 flex-1 flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <span className="font-mono text-[0.65rem] tracking-wider text-ink-soft uppercase">
            {book.category}
          </span>
          <StatusStamp available={book.available} />
        </div>

        <h3 className="font-display text-lg sm:text-xl leading-snug text-ink pr-1">
          {book.title}
        </h3>

        <p className="font-body text-sm text-ink-soft">
          {book.author} <span className="font-mono text-xs">· {book.publicationYear}</span>
        </p>

        <div className="mt-auto pt-3 flex flex-wrap gap-2 border-t border-line/80">
          <Link
            href={`/books/${book._id}`}
            className="text-sm font-semibold text-forest hover:text-forest-dark underline underline-offset-4"
          >
            Voir détails
          </Link>
          <Link
            href={`/books/edit/${book._id}`}
            className="text-sm font-semibold text-brass hover:text-brass-light underline underline-offset-4 ml-3"
          >
            Modifier
          </Link>
          <button
            type="button"
            onClick={() => onRequestDelete(book)}
            className="text-sm font-semibold text-rust hover:text-rust/70 underline underline-offset-4 ml-3"
          >
            Supprimer
          </button>
        </div>
      </div>
    </article>
  );
}
