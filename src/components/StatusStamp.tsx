export default function StatusStamp({
  available,
  className = "",
}: {
  available: boolean;
  className?: string;
}) {
  const label = available ? "Disponible" : "Emprunté";
  const color = available ? "text-moss" : "text-rust";

  return (
    <span
      className={`stamp inline-flex items-center px-2.5 py-1 font-display text-[0.65rem] sm:text-xs uppercase tracking-[0.15em] ${color} ${className}`}
    >
      {label}
    </span>
  );
}
