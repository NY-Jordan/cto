import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { enabledServices, expertisesIntro } from "@/content";
import { ExpertisesExplorer } from "./expertises-explorer";

export function Expertises() {
  return (
    <section id="expertises" aria-labelledby="expertises-title" className="bg-mist py-24 lg:py-36">
      <div className="container-editorial">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="expertises-title" eyebrow={expertisesIntro.eyebrow} title={expertisesIntro.title} className="lg:col-span-7" />
          <p className="text-lg leading-relaxed text-muted lg:col-span-4 lg:col-start-9">{expertisesIntro.description}</p>
        </Reveal>
        <div className="mt-16 lg:mt-24">
          <ExpertisesExplorer services={enabledServices} />
        </div>
      </div>
    </section>
  );
}
