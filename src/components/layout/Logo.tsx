import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Dra. Vannia Maldonado — inicio" className={`group inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-display text-[1.55rem] leading-none tracking-tight text-ink" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 40' }}>
        Vannia <span className="t-em">Maldonado</span>
      </span>
      <span className="hidden text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-mocha-deep sm:inline">ORL</span>
    </Link>
  );
}
