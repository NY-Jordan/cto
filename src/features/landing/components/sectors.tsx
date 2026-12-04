import { Reveal } from "@/components/shared/reveal";
import { enabledSectors, sectorsIntro } from "@/content";
import { SectorsShowcase } from "./sectors-showcase";

export function Sectors() {
  return (
    <section id="secteurs" aria-labelledby="sectors-title" className="on-dark bg-navy-950 py-24 text-white lg:py-36">
      <div className="container-editorial">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">{sectorsIntro.eyebrow}</p>
            <h2 id="sectors-title" className="mt-6 text-title font-bold text-balance">
              {sectorsIntro.title}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/65 lg:col-span-4 lg:col-start-9">{sectorsIntro.description}</p>
        </Reveal>
        <div className="mt-16 lg:mt-24">
          <SectorsShowcase sectors={enabledSectors} />
        </div>
      </div>
    </section>
  );
}
