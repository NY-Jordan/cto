import type { FaqItem } from "@/types/content";

/**
 * Réponses à faire valider par la direction avant mise en ligne.
 * Ne jamais y indiquer de tarifs, garanties ou délais contractuels non validés.
 */
export const faq: FaqItem[] = [
  {
    id: "processus",
    question: "Comment fonctionne votre processus de recrutement ?",
    answer:
      "Notre démarche suit cinq étapes : comprendre votre besoin et votre organisation, identifier les profils pertinents, évaluer les candidats, vous présenter une sélection argumentée, puis assurer un suivi après le recrutement selon les modalités convenues ensemble.",
  },
  {
    id: "profils",
    question: "Quels types de profils pouvez-vous rechercher ?",
    answer:
      "Nous intervenons sur des profils variés, des fonctions opérationnelles aux postes d'encadrement et de direction, dans de nombreux secteurs d'activité. Le plus simple est de nous présenter votre besoin : nous vous indiquerons comment nous pouvons y répondre.",
  },
  {
    id: "honoraires",
    question: "Comment sont calculés vos honoraires ?",
    answer:
      "Nos conditions dépendent de la nature de la mission : type de poste, nombre de recrutements, niveau de séniorité et accompagnement souhaité. Elles vous sont présentées dans une proposition écrite après un premier échange, avant tout engagement.",
  },
  {
    id: "pme",
    question: "Accompagnez-vous les petites et moyennes entreprises ?",
    answer:
      "Notre approche s'adapte à la taille et à l'organisation de chaque entreprise. Les structures qui ne disposent pas de service RH dédié peuvent notamment s'appuyer sur nous pour organiser leurs recrutements.",
  },
  {
    id: "delais",
    question: "Quels sont les délais de recrutement ?",
    answer:
      "Les délais varient selon le poste, la rareté du profil et la disponibilité des candidats. Nous vous communiquons une estimation réaliste dès notre premier échange, puis nous vous tenons informé de l'avancement de la mission.",
  },
  {
    id: "simultanes",
    question: "Pouvez-vous gérer plusieurs recrutements simultanément ?",
    answer:
      "Oui, plusieurs postes peuvent être traités dans le cadre d'une même mission. Nous définissons ensemble l'organisation et les priorités adaptées à votre volume de recrutement.",
  },
  {
    id: "candidature",
    question: "Comment déposer une candidature spontanée ?",
    answer:
      "Rendez-vous dans l'espace candidats de ce site et complétez le formulaire en joignant votre CV au format PDF. Votre profil pourra être étudié pour des missions présentes ou futures, sans garantie d'emploi.",
  },
  {
    id: "confidentialite",
    question: "Comment assurez-vous la confidentialité des informations ?",
    answer:
      "Les informations transmises par les entreprises et par les candidats sont utilisées uniquement dans le cadre de nos missions et ne sont partagées qu'avec les personnes concernées par le recrutement. Les recherches de cadres et dirigeants peuvent être conduites de manière entièrement confidentielle.",
  },
  {
    id: "rendez-vous",
    question: "Comment prendre rendez-vous avec un consultant CTO ?",
    answer:
      "Complétez le formulaire « Parlons de votre entreprise » en quelques minutes : un consultant vous recontacte pour convenir d'un premier échange.",
  },
];
