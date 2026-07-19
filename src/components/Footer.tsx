export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark text-parchment-dim mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm font-body">
        <p className="font-display text-base tracking-tight text-parchment">
          Le Cabinet de Lecture
        </p>
        <p className="font-mono text-xs text-parchment-dim/80">
          © {year} — Catalogue interne, projet Full Stack Next.js
        </p>
      </div>
    </footer>
  );
}
