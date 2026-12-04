import { Reveal } from "@/components/shared/reveal";
import { commitments, stats } from "@/content";

/**
 * Indicateurs de confiance : chiffres validés uniquement.
 * Sans chiffre renseigné, affiche les engagements qualitatifs.
 */
export function TrustIndicators() {
  const publishedStats = stats.filter((stat) => stat.value !== null);
  const useStats = publishedStats.length >= 2;

  return (
    <section id="engagements" aria-label={useStats ? "Le cabinet en chiffres" : "Nos engagements"} className="border-y border-line bg-mist">
      <div className="container-editorial">
        <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-0">
          {useStats
            ? publishedStats.map((stat, index) => (
                <li key={stat.id} className="border-b border-line py-8 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
                  <Reveal delay={index * 0.06}>
                    <p className="text-5xl font-extrabold tracking-tight text-navy-900">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="mt-2 text-sm text-muted">{stat.label}</p>
                  </Reveal>
                </li>
              ))
            : commitments.map((item, index) => (
                <li
                  key={item.title}
                  className="border-b border-line py-8 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0"
                >
                  <Reveal delay={index * 0.06} className="flex gap-5">
                    <span className="font-mono text-xs text-brand">0{index + 1}</span>
                    <div>
                      <h2 className="text-base font-bold text-navy-900">{item.title}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
