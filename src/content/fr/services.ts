import { serviceImages } from "@/config/images";
import type { Service } from "@/types/content";

/**
 * Expertises de CTO.
 * `enabled: false` = service non publié (ni sur la page d'accueil, ni dans le sitemap).
 * Ne publier que les services validés par la direction.
 */
export const services: Service[] = [
  {
    slug: "recrutement-et-selection",
    enabled: true,
    icon: "search",
    title: "Recrutement et sélection",
    summary:
      "Identification, présélection et évaluation de candidats correspondant aux besoins et à la culture de votre entreprise.",
    description:
      "Nous prenons en charge tout ou partie de votre processus de recrutement : définition du profil, diffusion et recherche, présélection des candidatures, entretiens et présentation d'une sélection argumentée de candidats.",
    scope: [
      "Analyse du poste et définition du profil recherché",
      "Recherche et sourcing des candidats",
      "Présélection et entretiens structurés",
      "Présentation d'une sélection argumentée",
    ],
    audience: "Entreprises souhaitant pourvoir un ou plusieurs postes avec un processus structuré.",
    photo: serviceImages.recrutement,
    requestNeed: "single-hire",
    seoTitle: "Recrutement et sélection au Cameroun",
    seoDescription:
      "CTO accompagne les entreprises au Cameroun dans le recrutement et la sélection de leurs collaborateurs : définition du profil, recherche, évaluation et présentation de candidats.",
  },
  {
    slug: "chasse-de-tetes",
    enabled: true,
    icon: "crown",
    title: "Chasse de têtes",
    summary: "Recherche ciblée de cadres, dirigeants et profils stratégiques.",
    description:
      "Pour les postes de direction et les profils rares, nous menons une recherche directe et confidentielle afin d'approcher des professionnels qui ne sont pas nécessairement en recherche active.",
    scope: [
      "Cartographie du marché et des profils cibles",
      "Approche directe et confidentielle",
      "Évaluation approfondie des candidats",
      "Accompagnement jusqu'à la prise de décision",
    ],
    audience: "Directions générales et conseils d'administration recrutant des cadres ou des dirigeants.",
    photo: serviceImages.chasse,
    requestNeed: "executive",
    seoTitle: "Chasse de têtes et recrutement de cadres au Cameroun",
    seoDescription:
      "Chasse de têtes au Cameroun : recherche confidentielle de cadres, dirigeants et profils stratégiques par CTO, cabinet de recrutement et de conseil RH.",
  },
  {
    slug: "placement-de-personnel",
    enabled: true,
    icon: "briefcase",
    title: "Placement de personnel",
    summary:
      "Accompagnement des entreprises dans la recherche de collaborateurs adaptés à leurs besoins opérationnels.",
    description:
      "Nous aidons les organisations à trouver rapidement des collaborateurs opérationnels, en tenant compte des compétences techniques attendues et des réalités du terrain.",
    scope: [
      "Recueil précis des besoins opérationnels",
      "Mobilisation de notre vivier de candidats",
      "Vérification des compétences clés",
      "Mise en relation avec l'entreprise",
    ],
    audience: "Entreprises ayant des besoins opérationnels, ponctuels ou récurrents.",
    photo: serviceImages.placement,
    requestNeed: "multiple-hires",
    seoTitle: "Placement de personnel au Cameroun",
    seoDescription:
      "Placement de personnel au Cameroun : CTO accompagne les entreprises dans la recherche de collaborateurs adaptés à leurs besoins opérationnels.",
  },
  {
    slug: "externalisation-du-recrutement",
    enabled: true,
    icon: "workflow",
    title: "Externalisation du recrutement",
    summary:
      "Accompagnement continu dans la gestion des besoins en recrutement et l'organisation des processus de sélection.",
    description:
      "Vous nous confiez la gestion de vos recrutements sur une période définie. Nous organisons les processus, coordonnons les entretiens et assurons un suivi régulier avec vos équipes.",
    scope: [
      "Organisation et pilotage des processus de recrutement",
      "Gestion de plusieurs postes en parallèle",
      "Coordination avec vos managers",
      "Points de suivi réguliers",
    ],
    audience: "Organisations sans service RH dédié ou en phase de croissance.",
    photo: serviceImages.externalisation,
    requestNeed: "outsourcing",
    seoTitle: "Externalisation du recrutement (RPO) au Cameroun",
    seoDescription:
      "Externalisez vos recrutements avec CTO : organisation des processus de sélection, gestion de plusieurs postes et suivi continu de vos besoins.",
  },
  {
    slug: "evaluation-des-talents",
    enabled: true,
    icon: "clipboard",
    title: "Évaluation des talents",
    summary:
      "Évaluation des compétences, des aptitudes professionnelles et de l'adéquation des candidats avec les postes proposés.",
    description:
      "Nous vous aidons à objectiver vos décisions grâce à des entretiens structurés et des mises en situation adaptées au poste, que les candidats viennent de nous ou de vos propres canaux.",
    scope: [
      "Entretiens structurés par compétences",
      "Mises en situation adaptées au poste",
      "Analyse de l'adéquation au poste et à l'équipe",
      "Synthèse écrite pour éclairer votre décision",
    ],
    audience: "Entreprises souhaitant fiabiliser leurs décisions de recrutement ou de mobilité interne.",
    photo: serviceImages.evaluation,
    requestNeed: "single-hire",
    seoTitle: "Évaluation des talents et des compétences",
    seoDescription:
      "Évaluation des compétences et des aptitudes professionnelles des candidats par CTO, pour des décisions de recrutement éclairées.",
  },
  {
    slug: "conseil-en-ressources-humaines",
    enabled: true,
    icon: "compass",
    title: "Conseil en ressources humaines",
    summary:
      "Accompagnement des organisations dans la structuration et l'amélioration de leurs pratiques RH.",
    description:
      "Nous accompagnons les directions dans la structuration de leurs pratiques RH : organisation, définitions de postes, processus de recrutement et d'intégration.",
    scope: [
      "Diagnostic des pratiques RH existantes",
      "Rédaction des fiches de poste",
      "Structuration des processus de recrutement et d'intégration",
      "Recommandations opérationnelles",
    ],
    audience: "Dirigeants et responsables RH souhaitant structurer leur fonction RH.",
    photo: serviceImages.conseil,
    requestNeed: "hr-support",
    seoTitle: "Conseil RH au Cameroun",
    seoDescription:
      "Conseil en ressources humaines au Cameroun : CTO accompagne les organisations dans la structuration et l'amélioration de leurs pratiques RH.",
  },
  {
    slug: "formation-et-developpement-des-competences",
    enabled: true,
    icon: "graduation",
    title: "Formation et développement des compétences",
    summary: "Accompagnement dans le développement des compétences individuelles et collectives.",
    description:
      "Nous aidons les organisations à identifier les besoins en compétences de leurs équipes et à construire des actions de développement adaptées.",
    scope: [
      "Identification des besoins en compétences",
      "Conception d'actions de développement",
      "Accompagnement des managers",
      "Suivi des progrès",
    ],
    audience: "Organisations souhaitant développer les compétences de leurs équipes.",
    photo: serviceImages.formation,
    requestNeed: "hr-support",
    seoTitle: "Formation et développement des compétences",
    seoDescription:
      "Formation et développement des compétences individuelles et collectives : l'accompagnement RH de CTO pour les entreprises.",
  },
  {
    // À activer uniquement si l'activité est confirmée et dispose des autorisations requises.
    slug: "interim-et-mise-a-disposition",
    enabled: false,
    icon: "users",
    title: "Intérim et mise à disposition de personnel",
    summary: "Mise à disposition de personnel qualifié pour vos besoins temporaires.",
    description:
      "Activité réservée : à publier uniquement après confirmation et obtention des autorisations applicables.",
    scope: [],
    audience: "Entreprises ayant des besoins temporaires de personnel.",
    photo: serviceImages.interim,
    requestNeed: "multiple-hires",
    seoTitle: "Intérim et mise à disposition de personnel",
    seoDescription: "Intérim et mise à disposition de personnel.",
  },
];

export const enabledServices = services.filter((service) => service.enabled);

export function getServiceBySlug(slug: string): Service | undefined {
  return enabledServices.find((service) => service.slug === slug);
}
