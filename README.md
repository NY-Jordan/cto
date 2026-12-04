# CTO — Recrutement & Conseil RH

Site institutionnel de **CTO — Central Touristique d'Orientation**, cabinet de recrutement et de conseil RH au Cameroun.
Première brique de l'écosystème digital du cabinet (futur ATS, CRM, espaces candidat / entreprise).

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint
```

Stack : Next.js 16 (App Router, Cache Components), React 19, TypeScript strict, Tailwind CSS 4,
Framer Motion (LazyMotion), React Hook Form + Zod 4, Lucide, `next/font` (Manrope + Geist Mono), `next/image`.

## Variables d'environnement

Copier `.env.example` en `.env.local`.

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique (canonical, sitemap, Open Graph). |
| `NEXT_PUBLIC_API_BASE_URL` | URL de l'API (ex. Laravel). **Absente = mode démonstration.** |
| `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_META_PIXEL_ID` | Active les fournisseurs analytics (soumis à consentement). |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Vérification Google Search Console. |

## Mode démonstration

Sans `NEXT_PUBLIC_API_BASE_URL`, les formulaires valident les saisies mais **rien n'est envoyé ni stocké**.
Un bandeau l'indique avant la saisie, et l'écran final affiche « Demande non transmise — mode démonstration ».
Aucune confirmation de succès n'est jamais affichée sans réponse positive de l'API.

## Contenus à compléter / valider (rien n'a été inventé)

Tout est centralisé ; une valeur `null` ou une liste vide **masque automatiquement** l'élément.

| Fichier | Contenu |
| --- | --- |
| `src/config/site.ts` | Coordonnées (adresse, téléphone, WhatsApp, email, horaires), réseaux sociaux, zones couvertes. Le bouton WhatsApp flottant n'apparaît que si `whatsapp` est renseigné. |
| `src/config/images.ts` | Photographies d’illustration générées par IA, optimisées en WebP dans `public/images/` et reliées aux emplacements. Prompts et dimensions : `output/imagegen/prompts.json`. Le portrait réel de la direction reste à fournir si un message du fondateur est publié. |
| `src/content/fr/landing.ts` | Chiffres clés (`stats`, `value: null` → engagements qualitatifs affichés), mot du dirigeant (`founderMessage`), ancienneté (`experience`). |
| `src/content/fr/services.ts` | Expertises : `enabled` pour publier/masquer. L'intérim / mise à disposition est désactivé tant que l'activité n'est pas confirmée et autorisée. |
| `src/content/fr/sectors.ts` | Domaines d'intervention (ce ne sont pas des références). |
| `src/content/fr/references.ts` | Logos, témoignages, études de cas — uniquement avec `authorized: true`. Section masquée tant qu'elle est vide. |
| `src/content/fr/jobs.ts` | Offres d'emploi réelles (remplacées par l'API quand elle est connectée). |
| `src/content/fr/faq.ts` | Réponses à faire valider (aucun tarif, délai ou garantie). |
| `src/app/mentions-legales`, `src/app/politique-de-confidentialite` | Les mentions `[À compléter : …]` (RCCM, NIU, hébergeur, durées de conservation…). |

Logo : identité typographique provisoire dans `src/components/shared/logo.tsx` (`LogoMark`), à remplacer par le logo définitif.

## Architecture

```
src/
  app/                      routes, metadata, sitemap, robots, OG image, pages légales, /expertises/[slug]
  components/
    layout/                 header (menu mobile, scroll spy), footer, WhatsApp, pages légales
    ui/                     boutons, champs de formulaire accessibles
    shared/                 logo, photo, animations, JSON-LD, liens suivis
  config/                   informations du cabinet, coordonnées, photothèque
  content/fr/               contenus éditoriaux (un dossier par langue)
  features/
    landing/                sections de la page d'accueil
    recruitment-request/    formulaire entreprise multi-étapes : schemas/, services/, components/
    candidates/             candidature + dépôt de CV : schemas/, services/, components/
    jobs/                   offres d'emploi : JobService, JobBoard
  i18n/                     langues (fr aujourd'hui, en prévu)
  lib/analytics/            AnalyticsService indépendant du fournisseur + consentement
  services/api-client.ts    client HTTP commun, détection du mode api/démo
  types/                    types métier partagés
```

### Contrats d'API attendus

| Service | Requête | Réponse |
| --- | --- | --- |
| `RecruitmentRequestService` | `POST /recruitment-requests` (JSON) | `201 { reference }` · `422 { message, errors }` · `429` |
| `CandidateApplicationService` | `POST /applications` (multipart, champ `cv` en PDF) | idem |
| `JobService` | `GET /jobs` | `JobOffer[]` |

Côté backend, prévoir impérativement : revalidation serveur (mêmes règles que les schémas Zod de `features/*/schemas`),
limitation de débit, rejet si le champ piège `website` est rempli, vérification du type MIME réel et de la taille du CV (5 Mo),
analyse antivirus, stockage hors racine publique, CORS restreint au domaine du site.
Aucun CV ni donnée personnelle n'est stocké dans le navigateur.

### Analytics

`track(event, payload)` dans `src/lib/analytics` — événements typés : `page_view`, `cta_click`, `service_view`,
`recruitment_form_open`, `recruitment_form_step`, `recruitment_form_abandon`, `recruitment_request_submitted`,
`whatsapp_click`, `phone_click`, `email_click`, `jobs_view`, `job_apply_click`, `application_submitted`.
En développement, les événements sont journalisés dans la console. Les fournisseurs soumis à consentement
(GA4, Meta) ne reçoivent rien sans accord (`setConsent("granted")`) ; leur script doit être chargé après consentement
et un bandeau de consentement ajouté au moment de leur activation.

### Version anglaise

Créer `src/content/en/` avec les mêmes exports que `src/content/fr/`, l'aiguiller dans `src/content/index.ts`,
puis introduire un segment `app/[locale]` (`src/i18n/config.ts`).
# cto
# cto
