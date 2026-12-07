
const ITEMS = ["UNAM", "Uberlândia, Brasil", "Sevilla, España", "Cuenca, Ecuador", "Rinología", "Cirugía plástica facial", "Base de cráneo", "Consejo Mexicano de ORL"];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div role="img" aria-label={`Formación: ${ITEMS.join(", ")}`} className="overflow-hidden border-y border-line bg-bone py-5">
      <div aria-hidden="true" className="flex w-max gap-12 [animation:marquee_46s_linear_infinite] motion-reduce:[animation:none]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl italic text-mocha-deep">
            {t}
            <span className="text-peach">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
