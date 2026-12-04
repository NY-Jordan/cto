import { z } from "zod";
import type { RecruitmentNeed } from "@/types/content";

export const TO_DEFINE = "À définir";

export const needOptions: { value: RecruitmentNeed; label: string; hint: string }[] = [
  { value: "single-hire", label: "Recruter un collaborateur", hint: "Un poste à pourvoir" },
  { value: "multiple-hires", label: "Recruter plusieurs collaborateurs", hint: "Plusieurs postes ou une équipe" },
  { value: "executive", label: "Rechercher un cadre ou un dirigeant", hint: "Recherche confidentielle" },
  { value: "outsourcing", label: "Externaliser mes recrutements", hint: "Accompagnement continu" },
  { value: "hr-support", label: "Obtenir un accompagnement RH", hint: "Conseil, structuration, formation" },
  { value: "other", label: "Autre besoin", hint: "Présentez-le nous" },
];

export const companySizeOptions = ["1 à 10 salariés", "11 à 50 salariés", "51 à 250 salariés", "Plus de 250 salariés", TO_DEFINE];
export const positionsOptions = ["1 poste", "2 à 5 postes", "6 à 10 postes", "Plus de 10 postes", TO_DEFINE];
export const timelineOptions = ["Dès que possible", "Dans le mois", "D'ici 1 à 3 mois", "Au-delà de 3 mois", TO_DEFINE];

const needValues = needOptions.map((option) => option.value) as [RecruitmentNeed, ...RecruitmentNeed[]];
const required = (message: string) => z.string().trim().min(1, message);

export const needStepSchema = z.object({
  need: z.enum(needValues, { error: "Sélectionnez le besoin qui correspond le mieux à votre situation." }),
});

export const companyStepSchema = z.object({
  companyName: required("Indiquez le nom de votre entreprise.").max(120),
  sector: required("Sélectionnez un secteur d'activité."),
  companySize: required("Sélectionnez la taille de votre entreprise."),
  city: required("Indiquez votre ville.").max(80),
  positions: required("Indiquez le nombre de postes."),
  timeline: required("Indiquez le délai souhaité."),
});

export const contactStepSchema = z.object({
  fullName: required("Indiquez vos nom et prénom.").max(120),
  jobTitle: required("Indiquez votre fonction.").max(120),
  email: z.email("Saisissez une adresse email valide.").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s().-]{8,20}$/, "Saisissez un numéro de téléphone valide (ex. +237 6XX XX XX XX)."),
  message: z.string().trim().max(2000, "2000 caractères maximum.").optional(),
  consent: z.boolean().refine((value) => value, "Votre accord est nécessaire pour traiter votre demande."),
  /** Champ piège anti-robots : doit rester vide. */
  website: z.string().max(0).optional(),
});

export const recruitmentRequestSchema = needStepSchema.extend(companyStepSchema.shape).extend(contactStepSchema.shape);

export type RecruitmentRequestInput = z.input<typeof recruitmentRequestSchema>;
export type RecruitmentRequest = z.output<typeof recruitmentRequestSchema>;

export const stepFields = [
  Object.keys(needStepSchema.shape),
  Object.keys(companyStepSchema.shape),
  Object.keys(contactStepSchema.shape),
] as (keyof RecruitmentRequest)[][];
