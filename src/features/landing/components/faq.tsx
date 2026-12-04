import { Reveal } from "@/components/shared/reveal";
import { faq } from "@/content";
import { FaqAccordion } from "./faq-accordion";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-24 lg:py-36">
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="mt-6 text-title font-bold text-navy-900 text-balance">
              Vous avez des questions ?
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-muted">
              Les réponses aux questions les plus fréquentes des entreprises et des candidats.
            </p>
          </div>
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqAccordion items={faq} />
        </div>
      </div>
    </section>
  );
}
