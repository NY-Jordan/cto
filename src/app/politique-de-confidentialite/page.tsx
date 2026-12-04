import { LegalPage, ToComplete } from "@/components/layout/legal-page";
import { contactConfig, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: `Comment ${siteConfig.shortName} collecte et protège les données personnelles des entreprises et des candidats.`,
  path: "/politique-de-confidentialite",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de confidentialité">
      <section>
        <p>
          La confidentialité est au cœur de notre métier. Cette politique explique quelles données {siteConfig.shortName} —{" "}
          {siteConfig.legalName} collecte via ce site, pourquoi, et quels sont vos droits.
        </p>
      </section>
      <section>
        <h2>Responsable du traitement</h2>
        <p>
          {siteConfig.legalName} — contact : {contactConfig.email ?? <ToComplete>email de contact pour les données personnelles</ToComplete>}
        </p>
      </section>
      <section>
        <h2>Données collectées</h2>
        <ul>
          <li>
            <strong>Demandes des entreprises</strong> : nom, fonction, coordonnées professionnelles, informations sur l&apos;entreprise et le
            besoin de recrutement.
          </li>
          <li>
            <strong>Candidatures</strong> : identité, coordonnées, ville, domaine professionnel, niveau d&apos;expérience, poste recherché, CV
            et lettre de motivation éventuelle.
          </li>
          <li>
            <strong>Mesure d&apos;audience</strong> : uniquement si vous l&apos;acceptez, des données de navigation anonymisées.
          </li>
        </ul>
      </section>
      <section>
        <h2>Finalités</h2>
        <p>
          Répondre aux demandes des entreprises, conduire nos missions de recrutement, constituer un vivier de talents et, le cas échéant,
          mesurer l&apos;audience du site. Les données ne sont ni vendues ni cédées à des tiers.
        </p>
      </section>
      <section>
        <h2>Destinataires</h2>
        <p>
          Les consultants de CTO et, pour les candidatures, les entreprises clientes concernées par un recrutement — uniquement avec
          l&apos;accord du candidat lorsqu&apos;il s&apos;agit de transmettre son profil.
        </p>
      </section>
      <section>
        <h2>Durée de conservation</h2>
        <p>
          <ToComplete>durées de conservation retenues pour les demandes et les candidatures</ToComplete>
        </p>
      </section>
      <section>
        <h2>Vos droits</h2>
        <p>
          Conformément à la réglementation applicable en matière de protection des données personnelles, vous pouvez demander l&apos;accès,
          la rectification ou la suppression de vos données, et retirer votre consentement à tout moment, en écrivant à{" "}
          {contactConfig.email ?? <ToComplete>email de contact</ToComplete>}.
        </p>
      </section>
      <section>
        <h2>Sécurité</h2>
        <p>
          Les CV et informations personnelles ne sont jamais conservés dans votre navigateur. Ils sont transmis de manière chiffrée et
          stockés sur des serveurs sécurisés à accès restreint.
        </p>
      </section>
    </LegalPage>
  );
}
