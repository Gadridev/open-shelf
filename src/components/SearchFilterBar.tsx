"use client";

export type StatusFilter = "tous" | "disponible" | "emprunte";

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "tous", label: "Tous" },
  { value: "disponible", label: "Disponible" },
  { value: "emprunte", label: "Emprunté" },
];

export default function SearchFilterBar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  resultCount,
}: {
  query: string;
  onQueryChange: (v: string) => void;
  filter: StatusFilter;
  onFilterChange: (v: StatusFilter) => void;
  resultCount: number;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
      <div className="flex-1 max-w-md">
        <label
          htmlFor="search"
          className="block font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft mb-1.5"
        >
          Rechercher — titre ou auteur
        </label>
        <div className="relative">
          <input
            id="search"
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="ex. Dumas, Dune, Sapiens…"
            className="w-full bg-card border border-line rounded-sm px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-brass focus:border-brass transition-shadow"
          />
        </div>
      </div>

      <div>
        <span className="block font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft mb-1.5">
          Statut
        </span>
        <div className="inline-flex rounded-sm border border-line overflow-hidden bg-card">
          {FILTERS.map((f, i) => (
            <button
              key={f.value}
              type="button"
              onClick={() => onFilterChange(f.value)}
              className={`px-3.5 py-2 text-sm font-semibold font-body transition-colors ${
                i !== 0 ? "border-l border-line" : ""
              } ${
                filter === f.value
                  ? "bg-forest text-parchment"
                  : "text-ink-soft hover:bg-parchment-dim"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="font-mono text-xs text-ink-soft md:pb-2.5 md:text-right">
        {resultCount} ouvrage{resultCount !== 1 ? "s" : ""}
      </p>
    </div>
  );
}
