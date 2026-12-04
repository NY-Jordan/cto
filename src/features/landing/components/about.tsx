import { Quote } from "lucide-react";
import { Photo } from "@/components/shared/photo";
import { PhotoReveal, Reveal } from "@/components/shared/reveal";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { about } from "@/content";

export function About() {
  const founder = about.founderMessage;

  return (
    <section id="a-propos" aria-labelledby="about-title" className="bg-white py-24 lg:py-36">
      <div className="container-editorial">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <PhotoReveal className="relative aspect-[4/5]">
              <Photo photo={founder?.photo ?? images.about} tone="mist" sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0" />
            </PhotoReveal>
            <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
              {founder ? `${siteConfig.shortName} — ${siteConfig.legalName}` : "Espace de travail — visuel d’illustration"}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <Reveal>
              <p className="eyebrow">{about.eyebrow}</p>
              <h2 id="about-title" className="mt-6 text-title font-bold text-navy-900 text-balance">
                {about.title}
              </h2>
              <p className="mt-10 text-xl leading-relaxed font-semibold text-navy-900 text-pretty">{about.intro}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-6 text-lg leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {about.experience && <p className="mt-6 font-semibold text-navy-900">{about.experience}</p>}
            </Reveal>

            <div className="mt-14 grid gap-px bg-line sm:grid-cols-2">
              {[about.mission, about.vision].map((block, index) => (
                <Reveal key={block.title} delay={index * 0.08} className="bg-white py-8 sm:pr-8 sm:even:pl-8">
                  <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand">{block.title}</h3>
                  <p className="mt-4 leading-relaxed text-ink/80">{block.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {founder && (
          <Reveal className="mt-24 grid gap-8 border-t border-navy-900 pt-12 lg:grid-cols-12">
            <Quote aria-hidden className="h-10 w-10 text-brand lg:col-span-1" strokeWidth={1.25} />
            <blockquote className="lg:col-span-8">
              <p className="text-subtitle font-semibold text-navy-900 text-balance">{founder.message}</p>
              <footer className="mt-6 text-sm text-muted">
                <span className="font-semibold text-navy-900">{founder.name}</span> — {founder.role}
              </footer>
            </blockquote>
          </Reveal>
        )}

        {/* Valeurs : composition typographique */}
        <Reveal className="mt-24 border-t border-line pt-12 lg:mt-32">
          <h3 className="eyebrow">Nos valeurs</h3>
          <ul className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-3 sm:gap-x-10">
            {about.values.map((value, index) => (
              <li key={value} className="flex items-baseline gap-3 text-[clamp(1.75rem,4vw,3.5rem)] font-extrabold tracking-[-0.04em] text-navy-900">
                <span className="font-mono text-xs font-normal tracking-normal text-brand">{String(index + 1).padStart(2, "0")}</span>
                {value}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
