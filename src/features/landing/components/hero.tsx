import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/shared/photo";
import { PhotoReveal, Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { images } from "@/config/images";
import { hero } from "@/content";

export function Hero() {
  return (
    <section id="accueil" aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      {/* Lignes de grille en filigrane : signature graphique du site */}
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="container-editorial relative grid gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-24">
        <div className="flex flex-col justify-center lg:col-span-7 lg:py-10">
          <Reveal>
            <p className="eyebrow">{hero.eyebrow}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 id="hero-title" className="mt-8 text-display font-extrabold text-navy-900 text-balance">
              <span className="block">{hero.titleLead}</span>
              <span className="block text-brand">{hero.titleAccent}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16} className="mt-10 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-8">
            <span aria-hidden className="hidden h-full w-px bg-navy-900 sm:block" />
            <div className="flex max-w-xl flex-col gap-4">
              <p className="text-lg leading-relaxed text-ink/80 text-pretty">{hero.description}</p>
              <p className="text-lg font-semibold leading-snug text-navy-900">{hero.statement}</p>
            </div>
          </Reveal>

          <Reveal delay={0.24} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink
              href="/#demande-recrutement"
              size="lg"
              trailingIcon={<ArrowRight className="h-4 w-4" />}
              trackAs={{ cta: "confiez-nous-votre-recrutement", location: "hero" }}
            >
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="/#expertises" size="lg" variant="secondary" trackAs={{ cta: "decouvrir-expertises", location: "hero" }}>
              {hero.secondaryCta}
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.32}>
            <Link
              href="/#candidats"
              className="group mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-navy-900"
            >
              {hero.candidateLink}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <PhotoReveal className="relative h-[26rem] sm:h-[34rem] lg:h-full lg:min-h-[40rem]">
            <Photo photo={images.hero} imageClassName="object-[50%_35%]" briefAt="top" priority tone="navy" sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0" />
          </PhotoReveal>
          {/* Cartouche institutionnel, décalé hors de la photo */}
          <Reveal
            delay={0.5}
            offset={12}
            className="relative -mt-10 ml-6 max-w-[19rem] border-l-2 border-brand bg-white p-6 sm:ml-10 lg:absolute lg:bottom-10 lg:-left-16 lg:mt-0 lg:ml-0"
          >
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand">{hero.captionTitle}</p>
            <p className="mt-2 text-base font-semibold leading-snug text-navy-900">{hero.captionText}</p>
          </Reveal>
        </div>
      </div>

      <div className="container-editorial relative hidden pb-8 lg:block">
        <Link href="/#engagements" className="inline-flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted hover:text-navy-900">
          <ArrowDown className="h-4 w-4" aria-hidden />
          Défiler
        </Link>
      </div>
    </section>
  );
}
