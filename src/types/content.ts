/**
 * Types métier partagés par la configuration, les contenus et les composants.
 * Toute donnée factuelle (chiffres, clients, coordonnées…) est optionnelle :
 * une valeur `null` ou un tableau vide masque automatiquement l'élément concerné.
 */

export type Locale = "fr" | "en";

export type IconName =
  | "user"
  | "users"
  | "crown"
  | "workflow"
  | "compass"
  | "help"
  | "search"
  | "target"
  | "briefcase"
  | "clipboard"
  | "scale"
  | "graduation"
  | "handshake"
  | "building";

export interface Photo {
  /** Chemin dans /public (ex. "/images/hero.jpg") ou URL autorisée dans next.config. `null` = emplacement réservé. */
  src: string | null;
  alt: string;
  /** Brief photographique affiché dans l'emplacement tant que la photo n'est pas fournie. */
  brief: string;
  /** Crédit éventuel (banque d'images, photographe). */
  credit?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  /** Publier uniquement les services validés par la direction de CTO. */
  enabled: boolean;
  icon: IconName;
  title: string;
  summary: string;
  description: string;
  /** Points couverts par l'expertise, affichés sur la page détaillée. */
  scope: string[];
  audience: string;
  photo: Photo;
  /** Besoin pré-sélectionné dans le formulaire entreprise. */
  requestNeed: RecruitmentNeed;
  seoTitle: string;
  seoDescription: string;
}

export interface Sector {
  id: string;
  enabled: boolean;
  label: string;
  note: string;
  photo: Photo;
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  label: string;
  /** `null` tant que le chiffre réel n'est pas validé : la statistique n'est pas affichée. */
  value: number | null;
  suffix?: string;
}

export interface Commitment {
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  /** Témoignage dont la publication a été autorisée par son auteur. */
  authorized: boolean;
}

export interface ClientLogo {
  name: string;
  logo: string;
  /** Autorisation écrite d'afficher le logo. */
  authorized: boolean;
}

export interface CaseStudy {
  title: string;
  sector: string;
  challenge: string;
  result: string;
  authorized: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ContractType = "CDI" | "CDD" | "Stage" | "Freelance" | "Alternance";

export interface JobOffer {
  id: string;
  title: string;
  location: string;
  contract: ContractType;
  sector: string;
  /** Date ISO (AAAA-MM-JJ). */
  publishedAt: string;
  summary: string;
  description: string;
  published: boolean;
}

export type RecruitmentNeed =
  | "single-hire"
  | "multiple-hires"
  | "executive"
  | "outsourcing"
  | "hr-support"
  | "other";

export interface FounderMessage {
  name: string;
  role: string;
  message: string;
  photo: Photo;
}
