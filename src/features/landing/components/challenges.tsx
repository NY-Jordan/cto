import { Photo } from "@/components/shared/photo";
import { PhotoReveal, Reveal } from "@/components/shared/reveal";
import { images } from "@/config/images";
import { challenges } from "@/content";

export function Challenges() {
  return (
    <section aria-labelledby="challenges-title" className="bg-white py-24 lg:py-36">
      <div className="container-editorial grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Colonne éditoriale fixe au défilement */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Vos enjeux</p>
              <h2 id="challenges-title" className="mt-6 text-title font-bold text-navy-900 text-balance">
                {challenges.title}
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{challenges.description}</p>
            </Reveal>
            <PhotoReveal delay={0.1} className="relative mt-12 hidden aspect-[4/3] lg:block">
              <Photo photo={images.challenges} tone="mist" sizes="40vw" className="absolute inset-0" />
            </PhotoReveal>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ol className="border-t border-navy-900">
            {challenges.items.map((item, index) => (
              <li key={item.title} className="group border-b border-line">
                <Reveal delay={index * 0.04} className="grid grid-cols-[3rem_1fr] gap-4 py-8 sm:grid-cols-[4.5rem_1fr] sm:py-10">
                  <span className="font-mono text-sm text-muted transition-colors group-hover:text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-subtitle font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-12 bg-navy-900 p-8 text-white sm:p-12">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-bright">{challenges.answerTitle}</p>
            <p className="mt-4 text-xl leading-snug font-semibold text-balance sm:text-2xl">{challenges.answer}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
