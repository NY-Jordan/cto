import { LegalPage, ToComplete } from "@/components/layout/legal-page";
import { contactConfig, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mentions légales",
  description: `Mentions légales du site de ${siteConfig.shortName} — ${siteConfig.legalName}.`,
  path: "/mentions-legales",
});

export default function LegalNoticePage() {
  return (
    <LegalPage title="Mentions légales">
      <section>
        <h2>Éditeur du site</h2>
        <p>
          {siteConfig.shortName} — {siteConfig.legalName}, {siteConfig.descriptor}.
        </p>
        <ul>
          <li>Forme juridique : <ToComplete>forme juridique</ToComplete></li>
          <li>Numéro d&apos;immatriculation (RCCM) : <ToComplete>RCCM</ToComplete></li>
          <li>Numéro d&apos;identifiant unique (NIU) : <ToComplete>NIU</ToComplete></li>
          <li>Siège social : {contactConfig.address ?? <ToComplete>adresse du siège</ToComplete>}</li>
          <li>Téléphone : {contactConfig.phone ?? <ToComplete>téléphone</ToComplete>}</li>
          <li>Email : {contactConfig.email ?? <ToComplete>email</ToComplete>}</li>
          <li>Directeur de la publication : <ToComplete>nom et fonction</ToComplete></li>
        </ul>
      </section>
      <section>
        <h2>Hébergement</h2>
        <p>
          <ToComplete>nom, adresse et contact de l&apos;hébergeur</ToComplete>
        </p>
      </section>
      <section>
        <h2>Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus de ce site (textes, éléments graphiques, logo) est la propriété de {siteConfig.legalName}, sauf
          mention contraire. Toute reproduction sans autorisation préalable est interdite. Les photographies éventuellement issues de
          banques d&apos;images sont utilisées sous licence et ne représentent pas des collaborateurs ou des clients du cabinet.
        </p>
      </section>
      <section>
        <h2>Responsabilité</h2>
        <p>
          Les informations publiées sur ce site sont fournies à titre indicatif. Le dépôt d&apos;une candidature ou d&apos;une demande ne
          vaut ni promesse d&apos;embauche, ni engagement contractuel.
        </p>
      </section>
    </LegalPage>
  );
}
