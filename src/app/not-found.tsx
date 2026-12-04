import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="container-editorial flex min-h-[60vh] flex-col justify-center py-24">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-6 max-w-3xl text-title font-extrabold text-navy-900">Cette page n&apos;existe pas ou a été déplacée.</h1>
        <div className="mt-10">
          <ButtonLink href="/" size="lg" trailingIcon={<ArrowRight className="h-4 w-4" />}>
            Retour à l&apos;accueil
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
