import { Reveal } from "@/components/shared/reveal";
import { methodology } from "@/content";

/**
 * Méthodologie en cinq étapes.
 * Desktop : frise horizontale avec ligne continue. Mobile : timeline verticale.
 */
export function Methodology() {
  return (
    <section id="approche" aria-labelledby="method-title" className="bg-white py-24 lg:py-36">
      <div className="container-editorial">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">{methodology.eyebrow}</p>
            <h2 id="method-title" className="mt-6 text-title font-bold text-navy-900 text-balance">
              <span className="block">{methodology.titleLead}</span>
              <span className="block text-brand">{methodology.titleAccent}</span>
            </h2>
          </div>
        </Reveal>

        <ol className="relative mt-16 lg:mt-24 lg:grid lg:grid-cols-5">
          {/* Ligne de la frise */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[0.4375rem] w-px bg-line lg:top-[0.4375rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full" />
          {methodology.steps.map((step, index) => (
            <li key={step.number} className="group relative pb-12 pl-12 last:pb-0 lg:pr-8 lg:pb-0 lg:pl-0">
              <Reveal delay={index * 0.1}>
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-[0.9375rem] w-[0.9375rem] border border-navy-900 bg-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand"
                />
                <p className="font-mono text-sm text-brand lg:mt-12">{step.number}</p>
                <h3 className="mt-3 text-[1.75rem] font-extrabold tracking-tight text-navy-900 lg:text-[2rem]">{step.title}</h3>
                <p className="mt-4 max-w-sm leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
