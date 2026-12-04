import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "@/components/shared/logo";
import { ContactLink } from "@/components/shared/contact-link";
import { activeSocialLinks, contactConfig, hasAnyContact, siteConfig } from "@/config/site";

const columns = [
  {
    title: "Entreprises",
    links: [
      { label: "Nos expertises", href: "/#expertises" },
      { label: "Notre méthodologie", href: "/#approche" },
      { label: "Secteurs d'activité", href: "/#secteurs" },
      { label: "Demander un recrutement", href: "/#demande-recrutement" },
    ],
  },
  {
    title: "Candidats",
    links: [
      { label: "Offres d'emploi", href: "/#offres" },
      { label: "Candidature spontanée", href: "/#candidature" },
      { label: "Déposer un CV", href: "/#candidature" },
    ],
  },
  {
    title: "Le cabinet",
    links: [
      { label: "À propos", href: "/#a-propos" },
      { label: "Nous contacter", href: hasAnyContact ? "/#contact" : "/#demande-recrutement" },
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
    ],
  },
];

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="on-dark bg-navy-950 text-white">
      <div className="container-editorial grid gap-14 py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex items-center gap-4">
            <LogoMark className="text-4xl" />
            <span className="h-9 w-px bg-white/20" />
            <span className="text-xs font-semibold uppercase leading-tight tracking-[0.14em] text-white/60">
              Recrutement
              <br />& Conseil RH
            </span>
          </div>
          <p className="text-sm font-semibold text-white/80">{siteConfig.legalName}</p>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Cabinet de recrutement et de conseil en ressources humaines, CTO accompagne les entreprises dans la recherche,
            l&apos;évaluation et le recrutement de leurs talents.
          </p>
          <p className="text-lg font-semibold tracking-tight text-white">{siteConfig.tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/40">{column.title}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="link-underline text-sm text-white/75 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {hasAnyContact && (
          <address id="contact" className="flex flex-col gap-4 not-italic lg:col-span-3">
            <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/40">Contact</h2>
            {contactConfig.address && (
              <p className="flex gap-3 text-sm text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" aria-hidden />
                <span>
                  {contactConfig.address}
                  {contactConfig.city && <>, {contactConfig.city}</>}
                </span>
              </p>
            )}
            {contactConfig.phone && (
              <ContactLink channel="phone" location="footer" href={`tel:${contactConfig.phone.replace(/\s+/g, "")}`} className="flex gap-3 text-sm text-white/75 hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" aria-hidden />
                {contactConfig.phone}
              </ContactLink>
            )}
            {contactConfig.email && (
              <ContactLink channel="email" location="footer" href={`mailto:${contactConfig.email}`} className="flex gap-3 text-sm text-white/75 hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" aria-hidden />
                {contactConfig.email}
              </ContactLink>
            )}
            {contactConfig.whatsapp && (
              <ContactLink channel="whatsapp" location="footer" href={`https://wa.me/${contactConfig.whatsapp}`} className="flex gap-3 text-sm text-white/75 hover:text-white">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" aria-hidden />
                WhatsApp
              </ContactLink>
            )}
            {contactConfig.openingHours && (
              <p className="flex gap-3 text-sm text-white/75">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" aria-hidden />
                {contactConfig.openingHours}
              </p>
            )}
          </address>
        )}
      </div>

      <div className="border-t border-white/10">
        <div className="container-editorial flex flex-col gap-4 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.shortName} — {siteConfig.legalName}. Tous droits réservés.
          </p>
          {activeSocialLinks.length > 0 && (
            <ul className="flex gap-5">
              {activeSocialLinks.map((link) => (
                <li key={link.network}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
