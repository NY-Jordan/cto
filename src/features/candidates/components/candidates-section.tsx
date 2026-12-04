import { ArrowDown } from "lucide-react";
import { Suspense } from "react";
import { Photo } from "@/components/shared/photo";
import { PhotoReveal, Reveal } from "@/components/shared/reveal";
import { buttonClasses } from "@/components/ui/button";
import { images } from "@/config/images";
import { candidatesIntro } from "@/content";
import { JobBoard } from "@/features/jobs/components/job-board";
import { JobService } from "@/features/jobs/services/job.service";
import { CandidateApplicationForm } from "./candidate-application-form";

async function Jobs() {
  const jobs = await JobService.list();
  return <JobBoard jobs={jobs} />;
}

/** Espace candidats : volontairement distinct du parcours entreprise (fond bleu clair). */
export function CandidatesSection() {
  return (
    <section id="candidats" aria-labelledby="candidates-title" className="relative bg-brand-soft py-24 lg:py-36">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="flex flex-col lg:col-span-6">
            <p className="eyebrow">{candidatesIntro.eyebrow}</p>
            <h2 id="candidates-title" className="mt-6 text-title font-bold text-navy-900 text-balance">
              {candidatesIntro.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{candidatesIntro.description}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed font-semibold text-navy-900">{candidatesIntro.invitation}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#offres" className={buttonClasses({ size: "lg", variant: "secondary", className: "bg-white" })}>
                {candidatesIntro.jobsCta}
              </a>
              <a href="#candidature" className={buttonClasses({ size: "lg" })}>
                {candidatesIntro.cvCta} <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
          <PhotoReveal className="relative aspect-[16/10] lg:col-span-5 lg:col-start-8 lg:aspect-auto lg:min-h-[30rem]">
            <Photo photo={images.candidates} imageClassName="object-[50%_30%]" tone="blue" sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0" />
          </PhotoReveal>
        </div>

        <div className="mt-20 grid gap-16 lg:mt-28 lg:grid-cols-12 lg:gap-10">
          <div id="offres" className="scroll-mt-28 lg:col-span-5">
            <h3 className="text-subtitle font-bold text-navy-900">Offres d&apos;emploi</h3>
            <p className="mt-3 text-muted">Les opportunités actuellement confiées à CTO.</p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-48 animate-pulse bg-white/60" aria-label="Chargement des offres" />}>
                <Jobs />
              </Suspense>
            </div>
          </div>

          <div id="candidature" className="scroll-mt-28 lg:col-span-6 lg:col-start-7">
            <div className="border border-brand-line bg-white p-6 sm:p-10">
              <h3 className="text-subtitle font-bold text-navy-900">Déposer ma candidature</h3>
              <p className="mt-3 mb-8 text-sm leading-relaxed text-muted">{candidatesIntro.disclaimer}</p>
              <CandidateApplicationForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
