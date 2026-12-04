import { sectorImages } from "@/config/images";
import type { Sector } from "@/types/content";

/**
 * Domaines d'intervention.
 * Ils décrivent les secteurs que CTO peut accompagner — ce ne sont pas des références clients.
 */
export const sectors: Sector[] = [
  { id: "banque", enabled: true, label: "Banque et assurance", note: "Fonctions commerciales, risques, conformité, back-office.", photo: sectorImages.banque },
  { id: "tech", enabled: true, label: "Technologie et télécommunications", note: "Profils techniques, projets, réseaux et relation client.", photo: sectorImages.tech },
  { id: "industrie", enabled: true, label: "Industrie et production", note: "Encadrement de production, maintenance, qualité, HSE.", photo: sectorImages.industrie },
  { id: "commerce", enabled: true, label: "Commerce et distribution", note: "Forces de vente, gestion de points de vente, achats.", photo: sectorImages.commerce },
  { id: "btp", enabled: true, label: "BTP et immobilier", note: "Conduite de travaux, ingénierie, gestion immobilière.", photo: sectorImages.btp },
  { id: "transport", enabled: true, label: "Transport et logistique", note: "Exploitation, supply chain, entreposage, transit.", photo: sectorImages.transport },
  { id: "hotellerie", enabled: true, label: "Hôtellerie et restauration", note: "Direction d'établissement, accueil, service, cuisine.", photo: sectorImages.hotellerie },
  { id: "tourisme", enabled: true, label: "Tourisme", note: "Agences, réceptifs, guides et métiers de l'accueil.", photo: sectorImages.tourisme },
  { id: "sante", enabled: true, label: "Santé", note: "Personnel médical, paramédical et administratif.", photo: sectorImages.sante },
  { id: "ong", enabled: true, label: "ONG et organisations internationales", note: "Gestion de projets, programmes, fonctions support.", photo: sectorImages.ong },
];

export const enabledSectors = sectors.filter((sector) => sector.enabled);
