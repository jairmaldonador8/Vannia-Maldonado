import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function ServicesList() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="section border-t border-line">
      <div className="wrap">
        <Reveal><p className="t-cap text-mocha-deep">Áreas de práctica</p></Reveal>
        <h2 id="areas-title" className="t-h2 mt-4 max-w-3xl">Servicios médico-quirúrgicos</h2>
        <ul className="mt-14 border-t border-line">
          {content.services.map((s, i) => (
            <Reveal as="li" key={s.id} className="grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:gap-10">
              <span aria-hidden="true" className="t-num t-cap text-muted lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <div className="lg:col-span-5">
                <h3 className="t-h3">{s.name}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{s.summary}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-x-6 gap-y-2 lg:col-span-6">
                {s.details.map((d) => (
                  <li key={d} className="text-[0.9375rem] text-ink-soft">{d}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
