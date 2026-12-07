import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { WordsReveal } from "@/components/motion/WordsReveal";

/** Servicio principal: texto de la doctora + «¿Es para ti?». El proceso es el recorrido (Journey). */
export function Technique() {
  const main = content.mainService;
  if (!main) return null;
  return (
    <section id="tecnica" aria-labelledby="tecnica-title" className="section">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="t-cap text-mocha-deep">Servicio principal</p>
            <h2 id="tecnica-title" className="t-h2 mt-5">
              <WordsReveal text="Rinoplastia ultrasónica *estética y funcional*" />
            </h2>
            <p className="t-lead mt-8">{main.intro}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="t-cap text-mocha-deep">{main.forYouTitle}</h3>
            <ul className="mt-5 border-t border-line">
              {main.forYou.map((item) => (
                <Reveal as="li" key={item} className="border-b border-line py-5 text-[1rem] leading-snug">
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
