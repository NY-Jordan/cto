import type { Photo } from "@/types/content";

/**
 * Bibliothèque photographique du site.
 *
 * Visuels d’illustration générés par IA, optimisés en WebP dans /public/images/.
 * Les prompts et dimensions sont conservés dans /output/imagegen/prompts.json.
 * Pour remplacer un visuel, modifier son chemin et son texte alternatif.
 *
 * Les personnes générées ou issues de banques d'images ne doivent jamais être présentées
 * comme des collaborateurs ou des clients de CTO : les textes alternatifs restent
 * descriptifs et aucune légende ne les nomme.
 */

const photo = (src: string, brief: string, alt: string): Photo => ({
  src,
  alt,
  brief,
  credit: "Visuel d’illustration généré par IA",
});

export const images = {
  hero: photo("/images/hero.webp",
    "Deux à trois professionnels africains en échange dans un bureau lumineux et contemporain, lumière naturelle, cadrage vertical.",
    "Professionnels en réunion de travail dans un bureau moderne",
  ),
  challenges: photo("/images/challenges.webp",
    "Dirigeant(e) pensif(ve) relisant des dossiers de candidature, plan rapproché, ambiance calme.",
    "Responsable relisant des dossiers de candidature",
  ),
  whyCto: photo("/images/why-cto.webp",
    "Entretien professionnel entre une consultante et un candidat, attitude d'écoute, tons sobres.",
    "Entretien professionnel entre deux personnes",
  ),
  about: photo("/images/about.webp",
    "Espace de réunion contemporain, lumière naturelle, mobilier sobre ; visuel d’illustration sans personnes.",
    "Illustration d’un espace de réunion lumineux et contemporain",
  ),
  candidates: photo("/images/candidates.webp",
    "Jeune talent africain souriant, en tenue professionnelle, dans un espace de travail moderne.",
    "Jeune professionnel dans un espace de travail moderne",
  ),
  request: photo("/images/request.webp",
    "Poignée de main ou échange entre une responsable RH et un consultant, cadrage serré.",
    "Échange entre une responsable RH et un consultant",
  ),
} satisfies Record<string, Photo>;

export const serviceImages = {
  recrutement: photo("/images/services/recrutement.webp", "Entretien de recrutement autour d'une table, vue latérale.", "Entretien de recrutement"),
  chasse: photo("/images/services/chasse.webp", "Dirigeant(e) en costume dans un bureau de direction, vue sur la ville.", "Dirigeante dans un bureau de direction"),
  placement: photo("/images/services/placement.webp", "Équipe opérationnelle au travail (atelier, site, plateau).", "Équipe opérationnelle au travail"),
  externalisation: photo("/images/services/externalisation.webp", "Consultant(e) organisant un planning de recrutement sur tableau.", "Organisation d'un processus de recrutement"),
  evaluation: photo("/images/services/evaluation.webp", "Mise en situation ou test d'évaluation en salle.", "Séance d'évaluation des compétences"),
  conseil: photo("/images/services/conseil.webp", "Atelier de travail avec une direction RH, post-it et documents.", "Atelier de conseil en ressources humaines"),
  formation: photo("/images/services/formation.webp", "Session de formation en petit groupe, formateur debout.", "Session de formation professionnelle"),
  interim: photo("/images/services/interim.webp", "Personnel mis à disposition sur site.", "Personnel en mission sur site"),
} satisfies Record<string, Photo>;

export const sectorImages = {
  banque: photo("/images/sectors/banque.webp", "Agence bancaire ou salle de marché, Douala ou Yaoundé.", "Environnement bancaire"),
  tech: photo("/images/sectors/tech.webp", "Ingénieurs devant des écrans, centre technique télécom.", "Équipe technologie et télécommunications"),
  industrie: photo("/images/sectors/industrie.webp", "Ligne de production, techniciens en EPI.", "Site industriel"),
  commerce: photo("/images/sectors/commerce.webp", "Grande surface ou entrepôt de distribution.", "Commerce et distribution"),
  btp: photo("/images/sectors/btp.webp", "Chantier, ingénieur casqué avec plans.", "Chantier de construction"),
  transport: photo("/images/sectors/transport.webp", "Port, camions ou plateforme logistique.", "Plateforme logistique"),
  hotellerie: photo("/images/sectors/hotellerie.webp", "Réception d'hôtel ou service en salle.", "Hôtellerie et restauration"),
  tourisme: photo("/images/sectors/tourisme.webp", "Guide touristique ou paysage camerounais avec visiteurs.", "Tourisme au Cameroun"),
  sante: photo("/images/sectors/sante.webp", "Personnel soignant dans un établissement de santé.", "Professionnels de santé"),
  ong: photo("/images/sectors/ong.webp", "Équipe terrain d'une organisation internationale.", "Équipe d'une organisation internationale"),
} satisfies Record<string, Photo>;
