import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { requestIntro } from "@/content";
import { RecruitmentRequestForm } from "./recruitment-request-form";

export function RecruitmentRequestSection() {
  return (
    <section id="demande-recrutement" aria-labelledby="request-title" className="bg-mist py-24 lg:py-36">
      <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">{requestIntro.eyebrow}</p>
            <h2 id="request-title" className="mt-6 text-title font-bold text-navy-900 text-balance">
              {requestIntro.title}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{requestIntro.description}</p>

            <div className="mt-12">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-navy-900">Après votre demande</h3>
              <ol className="mt-6 flex flex-col">
                {requestIntro.nextSteps.map((item, index) => (
                  <li key={item.title} className="relative grid grid-cols-[2.5rem_1fr] pb-7 last:pb-0">
                    {index < requestIntro.nextSteps.length - 1 && <span aria-hidden className="absolute top-8 bottom-1 left-[0.9rem] w-px bg-line" />}
                    <span className="flex h-7 w-7 items-center justify-center border border-navy-900 bg-white font-mono text-xs text-navy-900">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-bold text-navy-900">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="mt-12 flex flex-col gap-3 border-t border-line pt-8">
              {requestIntro.reassurance.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-navy-900">
                  <ShieldCheck className="h-4 w-4 text-brand" aria-hidden strokeWidth={1.75} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <div className="border border-line bg-white p-6 sm:p-10 lg:p-12">
            <RecruitmentRequestForm />
          </div>
        </div>
      </div>
    </section>
  );
}
