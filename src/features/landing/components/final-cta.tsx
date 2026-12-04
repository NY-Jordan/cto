import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { getDirectContact } from "@/config/site";
import { finalCta } from "@/content";

export function FinalCta() {
  const contact = getDirectContact();
  return (
    <section aria-labelledby="final-cta-title" className="on-dark relative overflow-hidden bg-navy-900 text-white">
      {/* Monogramme monumental en filigrane */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[4vw] -bottom-[6vw] text-[34vw] leading-none font-extrabold tracking-[-0.08em] text-white/[0.035] select-none"
      >
        CTO
      </span>
      <div className="container-editorial relative py-28 lg:py-44">
        <Reveal>
          <h2 id="final-cta-title" className="max-w-5xl text-display font-extrabold text-balance">
            {finalCta.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-xl leading-relaxed text-white/70 lg:col-span-6">{finalCta.description}</p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <ButtonLink
              href="/#demande-recrutement"
              size="lg"
              trailingIcon={<ArrowRight className="h-4 w-4" />}
              trackAs={{ cta: "parlons-de-vos-recrutements", location: "cta-final" }}
            >
              {finalCta.primary}
            </ButtonLink>
            <ButtonLink
              href={contact.href}
              size="lg"
              variant="outline-inverse"
              trackAs={{ cta: `contacter-cto-${contact.channel}`, location: "cta-final" }}
            >
              {finalCta.secondary}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
