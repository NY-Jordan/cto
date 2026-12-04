import { z } from "zod";

export const MAX_CV_SIZE = 5 * 1024 * 1024; // 5 Mo

export const experienceOptions = [
  "Étudiant / jeune diplômé",
  "Moins de 2 ans",
  "2 à 5 ans",
  "5 à 10 ans",
  "Plus de 10 ans",
];

export const professionalFieldOptions = [
  "Administration et gestion",
  "Commercial et vente",
  "Finance et comptabilité",
  "Ressources humaines",
  "Informatique et télécoms",
  "Ingénierie et technique",
  "Logistique et transport",
  "Hôtellerie, restauration et tourisme",
  "Santé",
  "Marketing et communication",
  "Juridique",
  "Autre",
];

const pdfFile = z
  .custom<File>((value) => typeof File !== "undefined" && value instanceof File, "Joignez votre CV au format PDF.")
  .refine((file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"), "Le CV doit être au format PDF.")
  .refine((file) => file.size <= MAX_CV_SIZE, "Le fichier ne doit pas dépasser 5 Mo.");

const required = (message: string) => z.string().trim().min(1, message);

export const candidateApplicationSchema = z.object({
  fullName: required("Indiquez vos nom et prénom.").max(120),
  email: z.email("Saisissez une adresse email valide.").max(160),
  phone: z.string().trim().regex(/^\+?[0-9\s().-]{8,20}$/, "Saisissez un numéro de téléphone valide."),
  city: required("Indiquez votre ville de résidence.").max(80),
  field: required("Sélectionnez votre domaine professionnel."),
  experience: required("Sélectionnez votre niveau d'expérience."),
  desiredPosition: required("Indiquez le poste recherché.").max(120),
  jobId: z.string().optional(),
  cv: pdfFile,
  coverLetter: z.string().trim().max(3000, "3000 caractères maximum.").optional(),
  consent: z.boolean().refine((value) => value, "Votre accord est nécessaire pour traiter votre candidature."),
  website: z.string().max(0).optional(),
});

export type CandidateApplicationInput = z.input<typeof candidateApplicationSchema>;
export type CandidateApplication = z.output<typeof candidateApplicationSchema>;
