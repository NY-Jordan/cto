import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Identité typographique provisoire CTO.
 * Pour intégrer le logo définitif : remplacer le contenu de <LogoMark /> par un <Image />.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-flex items-end font-extrabold leading-none tracking-[-0.06em]", className)}>
      CTO
      <span className="ml-[0.08em] mb-[0.12em] inline-block h-[0.2em] w-[0.2em] bg-brand" />
    </span>
  );
}

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/#accueil"
      aria-label={`${siteConfig.shortName} — ${siteConfig.descriptor}, retour à l'accueil`}
      className={cn("group flex items-center gap-3", tone === "light" ? "text-white" : "text-navy-900", className)}
    >
      <LogoMark className="text-[1.7rem]" />
      <span className={cn("h-7 w-px", tone === "light" ? "bg-white/25" : "bg-line")} />
      <span className={cn("text-[0.68rem] leading-tight font-semibold uppercase tracking-[0.14em]", tone === "light" ? "text-white/70" : "text-muted")}>
        Recrutement
        <br />& Conseil RH
      </span>
    </Link>
  );
}
