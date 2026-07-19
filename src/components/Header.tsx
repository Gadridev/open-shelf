import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-forest text-parchment border-b-4 border-brass">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
        <Link href="/" className="group flex items-baseline gap-3 min-w-0">
          <span
            aria-hidden
            className="hidden sm:inline-block text-brass-light font-mono text-xs tracking-[0.2em] border border-brass-light/60 rounded px-1.5 py-0.5"
          >
            N°01
          </span>
          <span className="font-display text-2xl sm:text-3xl tracking-tight truncate group-hover:text-brass-light transition-colors">
            Le Cabinet de Lecture
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6 font-body text-sm sm:text-base shrink-0">
          <Link
            href="/"
            className="hover:text-brass-light transition-colors underline-offset-4 hover:underline"
          >
            Accueil
          </Link>
          <Link
            href="/books/create"
            className="inline-flex items-center gap-1.5 rounded-sm bg-brass hover:bg-brass-light text-forest-dark font-semibold px-3 py-1.5 sm:px-4 sm:py-2 transition-colors"
          >
            <span aria-hidden>＋</span>
            <span className="hidden xs:inline">Ajouter un livre</span>
            <span className="xs:hidden">Ajouter</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
