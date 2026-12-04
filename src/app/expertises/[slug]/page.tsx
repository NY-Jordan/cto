import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/shared/icon";
import { JsonLd } from "@/components/shared/json-ld";
import { Photo } from "@/components/shared/photo";
import { Reveal } from "@/components/shared/reveal";
import { buttonClasses } from "@/components/ui/button";
import { enabledServices, getServiceBySlug, methodology } from "@/content";
import { NeedLink } from "@/features/recruitment-request/components/need-link";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return enabledServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/expertises/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({ title: service.seoTitle, description: service.seoDescription, path: `/expertises/${service.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/expertises/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const others = enabledServices.filter((item) => item.slug !== service.slug);

  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-editorial grid gap-12 py-14 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-7">
              <Link href="/#expertises" className="inline-flex items-center gap-2 text-sm text-muted hover:text-navy-900">
                <ArrowLeft className="h-4 w-4" aria-hidden /> Toutes nos expertises
              </Link>
              <p className="eyebrow mt-10 flex">Expertise</p>
              <h1 className="mt-6 text-title font-extrabold text-navy-900 text-balance">{service.title}</h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/80">{service.summary}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <NeedLink need={service.requestNeed} location={`page-${service.slug}`} className={buttonClasses({ size: "lg" })}>
                  Exprimer ce besoin <ArrowRight className="h-4 w-4" aria-hidden />
                </NeedLink>
              </div>
            </div>
            <div className="relative aspect-[4/3] lg:col-span-5 lg:aspect-auto">
              <Photo photo={service.photo} tone="navy" priority sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0" />
              <span className="absolute top-0 left-0 flex h-16 w-16 items-center justify-center bg-brand text-white">
                <Icon name={service.icon} className="h-7 w-7" />
              </span>
            </div>
          </div>
        </header>

        <section className="bg-white py-20 lg:py-28">
          <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <h2 className="text-subtitle font-bold text-navy-900">Notre accompagnement</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">{service.description}</p>
              <h3 className="mt-12 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand">Pour qui</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{service.audience}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <h2 className="text-subtitle font-bold text-navy-900">Ce que couvre cette expertise</h2>
              <ul className="mt-8 border-t border-navy-900">
                {service.scope.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-line py-5">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <span className="font-medium text-navy-900">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="method-steps" className="on-dark bg-navy-900 py-20 text-white lg:py-28">
          <div className="container-editorial">
            <h2 id="method-steps" className="text-subtitle font-bold">
              {methodology.titleLead} <span className="text-brand-bright">{methodology.titleAccent}</span>
            </h2>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {methodology.steps.map((step) => (
                <li key={step.number} className="border-t border-white/15 pt-6">
                  <p className="font-mono text-xs text-brand-bright">{step.number}</p>
                  <p className="mt-2 text-xl font-bold">{step.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </article>

      <nav aria-label="Autres expertises" className="bg-mist py-20 lg:py-28">
        <div className="container-editorial">
          <p className="eyebrow">Autres expertises</p>
          <ul className="mt-10 grid border-t border-navy-900 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug} className="border-b border-line">
                <Link href={`/expertises/${item.slug}`} className="group flex items-center justify-between gap-4 py-6 pr-6">
                  <span className="text-lg font-bold text-navy-900 group-hover:text-brand">{item.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
