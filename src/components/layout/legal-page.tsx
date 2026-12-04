import type { ReactNode } from "react";

/** Gabarit des pages légales. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="container-editorial grid lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <p className="eyebrow">Informations légales</p>
          <h1 className="mt-6 text-title font-extrabold text-navy-900">{title}</h1>
          <div className="mt-12 flex flex-col gap-10 leading-relaxed text-ink/80 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-900 [&_p+p]:mt-3 [&_section]:flex [&_section]:flex-col [&_section]:gap-3 [&_ul]:list-disc [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mention visible signalant une information à compléter par CTO. */
export function ToComplete({ children }: { children: ReactNode }) {
  return <span className="bg-amber-50 px-1 font-medium text-amber-900">[À compléter : {children}]</span>;
}
