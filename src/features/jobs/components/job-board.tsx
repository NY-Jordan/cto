"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Briefcase, CalendarDays, MapPin, Plus, SearchX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { cn, formatDateFr } from "@/lib/utils";
import type { JobOffer } from "@/types/content";

export const APPLY_EVENT = "cto:apply-job";
export interface ApplyDetail {
  jobId: string;
  title: string;
}

const ALL = "Tous";

export function JobBoard({ jobs }: { jobs: JobOffer[] }) {
  const [sector, setSector] = useState(ALL);
  const [contract, setContract] = useState(ALL);
  const [openId, setOpenId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  // Suivi : consultation des offres lorsque la liste devient visible.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        track("jobs_view", { count: jobs.length });
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [jobs.length]);

  const sectors = useMemo(() => [ALL, ...new Set(jobs.map((job) => job.sector))], [jobs]);
  const contracts = useMemo(() => [ALL, ...new Set(jobs.map((job) => job.contract))], [jobs]);
  const filtered = jobs.filter((job) => (sector === ALL || job.sector === sector) && (contract === ALL || job.contract === contract));

  const apply = (job: JobOffer) => {
    track("job_apply_click", { job_id: job.id });
    window.dispatchEvent(new CustomEvent<ApplyDetail>(APPLY_EVENT, { detail: { jobId: job.id, title: job.title } }));
    document.getElementById("candidature")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (jobs.length === 0) {
    return (
      <div ref={ref} className="flex flex-col items-start gap-6 border border-dashed border-brand-line bg-white p-8 sm:p-12">
        <span className="flex h-12 w-12 items-center justify-center bg-brand-soft text-brand">
          <Briefcase className="h-5 w-5" aria-hidden strokeWidth={1.5} />
        </span>
        <div>
          <h3 className="text-xl font-bold text-navy-900">Aucune offre publiée pour le moment</h3>
          <p className="mt-3 max-w-lg leading-relaxed text-muted">
            De nouvelles opportunités seront publiées ici. En attendant, transmettez-nous une candidature spontanée : votre profil
            pourra être étudié pour nos prochaines missions.
          </p>
        </div>
        <a href="#candidature" className={buttonClasses({ size: "md" })}>
          Déposer une candidature spontanée
        </a>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <FilterSelect label="Secteur" value={sector} options={sectors} onChange={setSector} />
        <FilterSelect label="Contrat" value={contract} options={contracts} onChange={setContract} />
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {filtered.length} offre{filtered.length > 1 ? "s" : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 flex items-center gap-3 border border-line bg-white p-6 text-muted">
          <SearchX className="h-5 w-5" aria-hidden /> Aucune offre ne correspond à ces critères.
        </div>
      ) : (
        <ul className="mt-6 border-t border-navy-900">
          {filtered.map((job) => {
            const isOpen = openId === job.id;
            return (
              <li key={job.id} className="border-b border-line bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`job-${job.id}`}
                  onClick={() => setOpenId(isOpen ? null : job.id)}
                  className="group flex w-full items-start justify-between gap-6 p-5 text-left sm:p-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-navy-900 group-hover:text-brand">{job.title}</h3>
                    <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                      <div className="flex items-center gap-1.5"><dt className="sr-only">Localisation</dt><MapPin className="h-3.5 w-3.5" aria-hidden /><dd>{job.location}</dd></div>
                      <div className="flex items-center gap-1.5"><dt className="sr-only">Contrat</dt><Briefcase className="h-3.5 w-3.5" aria-hidden /><dd>{job.contract}</dd></div>
                      <div className="flex items-center gap-1.5"><dt className="sr-only">Publication</dt><CalendarDays className="h-3.5 w-3.5" aria-hidden /><dd><time dateTime={job.publishedAt}>{formatDateFr(job.publishedAt)}</time></dd></div>
                      <div><dt className="sr-only">Secteur</dt><dd className="font-mono text-xs uppercase tracking-wider text-brand">{job.sector}</dd></div>
                    </dl>
                  </div>
                  <Plus aria-hidden className={cn("mt-1 h-5 w-5 shrink-0 text-muted transition-transform", isOpen && "rotate-45 text-brand")} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`job-${job.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-5 px-5 pb-6 sm:px-6">
                        <p className="font-semibold text-navy-900">{job.summary}</p>
                        <p className="whitespace-pre-line leading-relaxed text-muted">{job.description}</p>
                        <button type="button" onClick={() => apply(job)} className={buttonClasses({ size: "md", className: "self-start" })}>
                          Postuler à cette offre <ArrowRight className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="flex flex-1 flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-sm border border-line bg-white px-3 text-sm font-medium normal-case tracking-normal text-ink focus:border-brand focus:outline-none"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
