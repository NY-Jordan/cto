import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { hasPublishedReferences, publishedReferences, referencesIntro } from "@/content";

/** Masquée automatiquement tant qu'aucune référence réelle et autorisée n'est publiée. */
export function References() {
  if (!hasPublishedReferences) return null;
  const { logos, testimonials, caseStudies } = publishedReferences;

  return (
    <section id="references" aria-labelledby="references-title" className="border-t border-line bg-mist py-24 lg:py-36">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow">{referencesIntro.eyebrow}</p>
          <h2 id="references-title" className="mt-6 max-w-3xl text-title font-bold text-navy-900 text-balance">
            {referencesIntro.title}
          </h2>
        </Reveal>

        {logos.length > 0 && (
          <ul className="mt-16 grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((logo) => (
              <li key={logo.name} className="flex h-28 items-center justify-center border-r border-b border-line bg-white p-6">
                <Image src={logo.logo} alt={logo.name} width={140} height={48} className="h-10 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
              </li>
            ))}
          </ul>
        )}

        {testimonials.length > 0 && (
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {testimonials.map((item) => (
              <Reveal key={item.author}>
                <figure className="border-t border-navy-900 pt-8">
                  <blockquote className="text-xl leading-snug font-semibold text-navy-900">« {item.quote} »</blockquote>
                  <figcaption className="mt-6 text-sm text-muted">
                    <span className="font-semibold text-navy-900">{item.author}</span> — {item.role}, {item.company}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}

        {caseStudies.length > 0 && (
          <div className="mt-16 grid gap-px bg-line md:grid-cols-3">
            {caseStudies.map((study) => (
              <article key={study.title} className="bg-white p-8">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand">{study.sector}</p>
                <h3 className="mt-3 text-lg font-bold text-navy-900">{study.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{study.challenge}</p>
                <p className="mt-4 text-sm font-semibold text-navy-900">{study.result}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
