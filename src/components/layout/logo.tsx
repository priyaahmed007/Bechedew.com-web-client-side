import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <path d="M11 2h12l8 8v22H3V10z" fill="#ffc53d" stroke="#17213a" strokeWidth="2" />
        <circle cx="17" cy="10" r="3" fill="#fff" stroke="#17213a" strokeWidth="2" />
        <path d="M11 22l4 4 8-9" fill="none" stroke="#17213a" strokeWidth="3" />
      </svg>
      <span className={`font-display text-xl font-extrabold ${light ? "text-white" : "text-ink"}`}>
        Bechedaw.com
      </span>
    </Link>
  );
}
