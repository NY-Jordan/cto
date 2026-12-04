import type { Metadata } from "next";
import { activeSocialLinks, contactConfig, siteConfig } from "@/config/site";
import type { FaqItem, Service } from "@/types/content";

export const seoKeywords = [
  "cabinet de recrutement Cameroun",
  "agence de recrutement Cameroun",
  "cabinet de recrutement Yaoundé",
  "cabinet de recrutement Douala",
  "conseil RH Cameroun",
  "placement de personnel Cameroun",
  "recrutement de cadres Cameroun",
  "chasse de têtes Cameroun",
  "externalisation du recrutement",
  "cabinet de recrutement Afrique",
];

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
  };
}

/** Schema.org EmploymentAgency — uniquement les champs renseignés et vérifiés. */
export function organizationJsonLd() {
  const address =
    contactConfig.address || contactConfig.city
      ? {
          "@type": "PostalAddress",
          ...(contactConfig.address && { streetAddress: contactConfig.address }),
          ...(contactConfig.city && { addressLocality: contactConfig.city }),
          addressCountry: siteConfig.countryCode,
        }
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    "@id": absoluteUrl("/#organisation"),
    name: siteConfig.shortName,
    legalName: siteConfig.legalName,
    alternateName: `${siteConfig.shortName} — ${siteConfig.descriptor}`,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Country", name })),
    ...(address && { address }),
    ...(contactConfig.phone && { telephone: contactConfig.phone }),
    ...(contactConfig.email && { email: contactConfig.email }),
    ...(activeSocialLinks.length > 0 && { sameAs: activeSocialLinks.map((link) => link.url) }),
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    url: absoluteUrl(`/expertises/${service.slug}`),
    provider: { "@id": absoluteUrl("/#organisation") },
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Country", name })),
  };
}
