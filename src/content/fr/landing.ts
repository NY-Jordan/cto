import type { Commitment, FounderMessage, MethodStep, NavItem, Stat } from "@/types/content";

export const mainNav: NavItem[] = [
  { label: "Accueil", href: "/#accueil" },
  { label: "Nos expertises", href: "/#expertises" },
  { label: "Notre approche", href: "/#approche" },
  { label: "Secteurs d'activité", href: "/#secteurs" },
  { label: "À propos", href: "/#a-propos" },
];

export const hero = {
  eyebrow: "Cabinet de recrutement & conseil RH",
  titleLead: "Les talents d'aujourd'hui.",
  titleAccent: "La réussite de demain.",
  description:
    "CTO accompagne les entreprises dans la recherche, l'évaluation et le recrutement des talents qui feront la différence au sein de leur organisation.",
  statement: "Parce que derrière chaque entreprise performante se trouvent les bonnes personnes.",
  primaryCta: "Confiez-nous votre recrutement",
  secondaryCta: "Découvrir nos expertises",
  candidateLink: "Vous recherchez un emploi ? Découvrez nos opportunités.",
  captionTitle: "Recrutement · Évaluation · Conseil RH",
  captionText: "Au service des entreprises au Cameroun",
};

/**
 * Indicateurs chiffrés. Laisser `value: null` tant que le chiffre n'est pas validé.
 * Si aucun chiffre n'est renseigné, la section affiche les engagements qualitatifs.
 */
export const stats: Stat[] = [
  { id: "years", label: "Années d'expérience", value: null },
  { id: "companies", label: "Entreprises accompagnées", value: null, suffix: "+" },
  { id: "hires", label: "Candidats recrutés", value: null, suffix: "+" },
  { id: "sectors", label: "Secteurs d'activité couverts", value: null },
];

export const commitments: Commitment[] = [
  { title: "Expertise du marché local", description: "Une lecture fine des réalités professionnelles camerounaises." },
  { title: "Accompagnement personnalisé", description: "Un interlocuteur dédié, attentif à votre contexte." },
  { title: "Confidentialité", description: "Vos projets et les données des candidats sont protégés." },
  { title: "Approche orientée résultats", description: "Un processus structuré, centré sur la qualité des recrutements." },
];

export const challenges = {
  title: "Recruter ne devrait pas ralentir votre croissance.",
  description:
    "Trouver les bonnes compétences, évaluer les candidats et prendre les bonnes décisions de recrutement demande du temps, des ressources et une véritable expertise.",
  items: [
    { title: "Des profils qualifiés difficiles à trouver", text: "Les compétences recherchées sont rares, ou les bons candidats ne répondent pas aux annonces." },
    { title: "Un temps de recrutement excessif", text: "Tri des CV, entretiens, relances : le recrutement mobilise vos équipes au détriment de leur activité." },
    { title: "Des ressources RH internes limitées", text: "Sans fonction RH dédiée, structurer un processus de sélection rigoureux devient complexe." },
    { title: "Des compétences difficiles à évaluer", text: "Un CV et un entretien ne suffisent pas toujours à mesurer l'adéquation réelle au poste." },
    { title: "Le coût d'une erreur de recrutement", text: "Un mauvais choix pèse sur la performance, sur l'équipe et sur votre image d'employeur." },
    { title: "Recruter vite sans sacrifier la qualité", text: "Une ouverture de site, un départ imprévu : l'urgence ne doit pas compromettre l'exigence." },
  ],
  answerTitle: "Notre rôle",
  answer:
    "CTO prend en charge ces enjeux à vos côtés — de la définition du besoin à la sélection finale — pour que vous puissiez vous concentrer sur votre activité principale.",
};

export const expertisesIntro = {
  eyebrow: "Nos solutions",
  title: "Des solutions RH adaptées à vos ambitions.",
  description:
    "Chaque entreprise possède ses propres défis. CTO propose un accompagnement adapté à vos besoins, à votre organisation et à vos objectifs de développement.",
};

export const whyCto = {
  eyebrow: "La différence CTO",
  titleLead: "Bien plus qu'un cabinet de recrutement.",
  titleAccent: "Un partenaire de votre réussite.",
  points: [
    { title: "Une connaissance du marché local", text: "Une compréhension des réalités économiques, professionnelles et humaines du marché camerounais." },
    { title: "Une approche personnalisée", text: "Chaque mission est étudiée selon les besoins spécifiques de l'entreprise." },
    { title: "Une méthodologie rigoureuse", text: "Un processus structuré permettant d'identifier et d'évaluer les profils pertinents." },
    { title: "Un accompagnement humain", text: "Une relation professionnelle fondée sur l'écoute, la disponibilité et la confiance." },
    { title: "La confidentialité", text: "Une attention particulière portée aux informations des entreprises et des candidats." },
    { title: "Une vision à long terme", text: "L'ambition de construire des relations durables avec les entreprises accompagnées." },
  ],
  cta: "Échangeons sur vos besoins",
};

export const methodology = {
  eyebrow: "Notre approche",
  titleLead: "Une méthode claire.",
  titleAccent: "Des décisions éclairées.",
  steps: [
    { number: "01", title: "Comprendre", description: "Nous analysons votre organisation, votre culture, vos objectifs et les compétences recherchées." },
    { number: "02", title: "Identifier", description: "Nous mobilisons nos canaux de recherche et notre réseau professionnel pour identifier les profils pertinents." },
    { number: "03", title: "Évaluer", description: "Nous présélectionnons et évaluons les candidats selon les exigences du poste." },
    { number: "04", title: "Sélectionner", description: "Nous présentons une sélection de profils qualifiés pour faciliter votre prise de décision." },
    { number: "05", title: "Accompagner", description: "Nous assurons un suivi après le recrutement selon les modalités convenues." },
  ] satisfies MethodStep[],
};

export const sectorsIntro = {
  eyebrow: "Nos domaines d'intervention",
  title: "Des talents pour chaque secteur.",
  description:
    "Les enjeux de recrutement diffèrent selon les industries. Notre approche s'adapte aux réalités et aux besoins spécifiques de chaque organisation.",
};

export const about = {
  eyebrow: "Notre histoire",
  title: "L'humain au cœur de chaque recrutement.",
  intro:
    "CTO — Central Touristique d'Orientation accompagne les entreprises dans leurs enjeux de recrutement et de développement des talents.",
  paragraphs: [
    "Convaincus que la réussite d'une organisation repose avant tout sur les femmes et les hommes qui la composent, nous plaçons l'humain, l'écoute et le professionnalisme au cœur de notre démarche.",
    "Aujourd'hui, CTO poursuit sa transformation avec une ambition claire : associer l'expertise humaine aux outils modernes pour offrir une expérience de recrutement plus structurée et plus efficace.",
  ],
  mission: {
    title: "Notre mission",
    text: "Aider les entreprises à identifier, évaluer et recruter les personnes qui porteront leur développement, et accompagner les candidats vers des opportunités qui leur correspondent.",
  },
  vision: {
    title: "Notre vision",
    text: "Devenir un acteur de référence du recrutement et de l'accompagnement RH au Cameroun, puis en Afrique.",
  },
  values: ["Intégrité", "Professionnalisme", "Respect", "Confidentialité", "Engagement", "Excellence"],
  /**
   * Mot du directeur général : renseigner uniquement avec un texte et une photo réels.
   * `null` = bloc masqué.
   */
  founderMessage: null as FounderMessage | null,
  /** Ancienneté / historique validés (ex. « Fondé en … »). `null` = masqué. */
  experience: null as string | null,
};

export const candidatesIntro = {
  eyebrow: "Votre avenir professionnel",
  title: "Votre prochaine opportunité commence ici.",
  description:
    "Vous recherchez un emploi, souhaitez donner une nouvelle direction à votre carrière ou découvrir de nouvelles opportunités professionnelles ?",
  invitation: "Rejoignez le vivier de talents de CTO et transmettez-nous votre candidature.",
  jobsCta: "Consulter les offres d'emploi",
  cvCta: "Déposer mon CV",
  disclaimer:
    "Le dépôt d'une candidature permet à nos consultants de considérer votre profil pour des missions présentes ou futures. Il ne constitue pas une garantie d'emploi.",
};

export const requestIntro = {
  eyebrow: "Parlons de votre entreprise",
  title: "Votre prochain recrutement commence par une conversation.",
  description:
    "Vous recherchez de nouveaux collaborateurs ou souhaitez structurer vos recrutements ? Présentez-nous vos besoins et découvrons ensemble comment CTO peut vous accompagner.",
  nextSteps: [
    { title: "Étude de votre demande", text: "Un consultant prend connaissance de votre besoin et de votre contexte." },
    { title: "Premier échange", text: "Nous revenons vers vous pour préciser vos attentes et répondre à vos questions." },
    { title: "Proposition d'accompagnement", text: "Vous recevez une proposition adaptée, sans engagement de votre part." },
  ],
  reassurance: ["Sans création de compte", "Sans engagement", "Informations traitées de façon confidentielle"],
};

export const finalCta = {
  title: "Les bonnes personnes changent tout.",
  description: "Construisons ensemble les équipes qui accompagneront la croissance de votre entreprise.",
  primary: "Parlons de vos recrutements",
  secondary: "Contacter CTO",
};

export const referencesIntro = {
  eyebrow: "Ils nous font confiance",
  title: "Des relations construites sur la confiance.",
};
