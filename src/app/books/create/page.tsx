import Link from "next/link";
import BookForm from "@/components/BookForm";

export default function CreateBookPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-10 sm:py-14">
      <Link
        href="/"
        className="inline-block font-mono text-xs uppercase tracking-[0.15em] text-ink-soft hover:text-ink mb-6"
      >
        ← Retour au catalogue
      </Link>

      <div className="relative bg-card border border-line rounded-sm shadow-[4px_4px_0_0_rgba(30,42,34,0.08)] p-6 sm:p-10">
        <div
          aria-hidden
          className="catalog-hole absolute left-4 top-4 h-2.5 w-2.5 rounded-full bg-parchment"
        />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-2 pl-1">
          Nouvelle fiche
        </p>
        <h1 className="font-display text-3xl text-forest mb-8 pl-1">
          Ajouter un livre
        </h1>

        <BookForm mode="create" />
      </div>
    </div>
  );
}
