import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/shared/photo";
import { PhotoReveal, Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { images } from "@/config/images";
import { whyCto } from "@/content";

export function WhyCto() {
  return (
    <section aria-labelledby="why-title" className="on-dark relative overflow-hidden bg-navy-900 text-white">
      <div className="grid lg:grid-cols-12">
        <PhotoReveal className="relative h-80 sm:h-[28rem] lg:col-span-5 lg:h-auto">
          <Photo photo={images.whyCto} imageClassName="object-[50%_30%]" tone="navy" sizes="(min-width: 1024px) 42vw, 100vw" className="absolute inset-0" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy-900/40" />
        </PhotoReveal>

        <div className="px-5 py-20 sm:px-8 lg:col-span-7 lg:py-32 lg:pr-14 lg:pl-20 xl:pr-[max(3.5rem,calc((100vw-88rem)/2+3.5rem))]">
          <Reveal>
            <p className="eyebrow">{whyCto.eyebrow}</p>
            <h2 id="why-title" className="mt-6 text-title font-bold text-balance">
              <span className="block">{whyCto.titleLead}</span>
              <span className="block text-brand-bright">{whyCto.titleAccent}</span>
            </h2>
          </Reveal>

          <dl className="mt-14 grid gap-x-12 sm:grid-cols-2">
            {whyCto.points.map((point, index) => (
              <Reveal key={point.title} delay={(index % 2) * 0.08} className="border-t border-white/15 py-7">
                <dt className="flex items-baseline gap-4 text-lg font-bold">
                  <span className="font-mono text-xs font-normal text-brand-bright">{String(index + 1).padStart(2, "0")}</span>
                  {point.title}
                </dt>
                <dd className="mt-3 pl-8 text-sm leading-relaxed text-white/65">{point.text}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal className="mt-12">
            <ButtonLink
              href="/#demande-recrutement"
              variant="inverse"
              size="lg"
              trailingIcon={<ArrowRight className="h-4 w-4" />}
              trackAs={{ cta: "echangeons-sur-vos-besoins", location: "pourquoi-cto" }}
            >
              {whyCto.cta}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
