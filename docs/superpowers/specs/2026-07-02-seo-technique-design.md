# Sous-projet 4 — SEO technique (Design)

**Date :** 2026-07-02
**Contexte :** Suite des sous-projets 1 (fondations), 2 (Accueil + Tarifs), 3 (CMS Sanity), 2bis (pages restantes, 9 pages avec contenu réel). Ce document couvre le volet SEO technique : metadata par page, redirections 301, sitemap/robots, données structurées JSON-LD.

**Domaine assumé :** `https://www.autoecolemyriam.fr` (site existant, refonte du même domaine). Utilisé comme base URL pour sitemap, canonical, Open Graph, JSON-LD.

## Périmètre

- Metadata (`title` + `description` + Open Graph) sur les 12 pages existantes.
- Redirections 301 réelles, table complète de l'audit section 1.2 (18 entrées), dans `next.config.ts`.
- `app/sitemap.ts` et `app/robots.ts` (App Router, génération native Next.js).
- JSON-LD `EducationalOrganization` injecté en root layout.
- Hors périmètre : widget avis Google réel (pas de clé API Google Places disponible), compression vidéo hero (pas de vidéo dans le projet actuel), actions Google Business Profile (hors code, action manuelle de la direction), nettoyage sécurité WordPress (ticket séparé, hors ce repo).

## 1. Metadata par page

Chaque `page.tsx` exporte `export const metadata: Metadata`. Titres et descriptions dérivés des balises Hn de l'audit (section 4.1) pour les pages couvertes par l'audit ; formulation cohérente pour les pages non couvertes (Boîte Auto, Notre Équipe, Avis, Mentions légales, Réclamations).

| Page | Title | Description |
|---|---|---|
| `/` | Auto-École Myriam à Agen — Permis B, AAC, Boîte Auto, Code | Auto-école à Agen face aux lycées Palissy et De Baudre. Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Devis et inscription en ligne. |
| `/permis-b` | Permis B à Agen : code et conduite avec suivi personnalisé | Formation complète au Permis B à Agen : code, heures de conduite, examen. Suivi personnalisé, moniteurs diplômés d'État. |
| `/permis-aac` | Conduite Accompagnée (AAC) à Agen dès 15 ans | Réduisez votre période probatoire de 3 ans à 2 ans avec la Conduite Accompagnée à Agen. Formules avec ou sans le code. |
| `/permis-boite-auto` | Permis Boîte Automatique à Agen : plus rapide, moins de stress | Formation réduite (13h), conduite simplifiée, accès facilité aux métiers de la conduite (VTC, livraison). |
| `/code-de-la-route` | Code de la route à Agen : stage intensif 4 jours ou suivi classique | Révisez le code de la route à Agen : stage intensif 4 jours ou suivi classique avec accès parent en temps réel. |
| `/tarifs` | Tarifs auto-école à Agen — Permis B, AAC, Boîte Auto, Code | Tous nos tarifs en toute transparence : Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Prix TTC. |
| `/notre-equipe` | Notre équipe — Auto-École Myriam Agen | Découvrez nos moniteurs diplômés d'État et notre flotte de véhicules manuels et automatiques à Agen. |
| `/avis-resultats` | Avis & Résultats — Auto-École Myriam Agen | Taux de réussite et avis de nos élèves à l'auto-école Myriam, Agen. |
| `/contact` | Contactez l'auto-école Myriam à Agen — Réponse sous 24h | Contactez l'auto-école Myriam à Agen : téléphone, email, formulaire de contact, plan d'accès. |
| `/mentions-legales` | Mentions légales — Auto-École Myriam | Mentions légales de l'auto-école Myriam : éditeur, hébergeur, propriété intellectuelle, données personnelles. |
| `/reclamations` | Réclamations — Auto-École Myriam | Procédure de réclamation de l'auto-école Myriam, établissement agréé par la préfecture. |
| `/studio` | pas de metadata (route technique, exclue du sitemap et de l'indexation via `robots.ts`) | — |

Root layout garde un `title.template` (`%s | Auto-École Myriam`) et une metadata `default` réutilisée sur `/`.

## 2. Redirections 301

Table complète reprise de l'audit section 1.2, implémentée dans `next.config.ts` via `redirects()`, `permanent: true` pour chacune (301) :

| Source | Destination |
|---|---|
| `/index.php/` | `/` |
| `/index.php/nous-contacter/` | `/contact` |
| `/index.php/notre-equipe/` | `/notre-equipe` |
| `/index.php/programme-de-formation/` | `/permis-b` |
| `/index.php/code/` | `/code-de-la-route` |
| `/index.php/voitures/` | `/notre-equipe#notre-flotte` |
| `/index.php/voitures-classiques/` | `/notre-equipe#notre-flotte` |
| `/index.php/notice-aac-et-cs/` | `/permis-aac#modalites` |
| `/index.php/conduite-accompagnee/` | `/permis-aac` |
| `/index.php/critere/` | `/permis-b#conditions-inscription` |
| `/index.php/plan-de-gestion-des-reclamations/` | `/reclamations` |
| `/index.php/reglements/` | `/mentions-legales` |
| `/index.php/permis-b-avec-le-code-1390e/` | `/tarifs` |
| `/index.php/permis-b-sans-le-code-1150e/` | `/tarifs` |
| `/index.php/conduite-accompagnee-avec-le-code-1420e/` | `/tarifs` |
| `/index.php/conduite-accompagnee-sans-le-code-1250e/` | `/tarifs` |
| `/index.php/permis-boite-automatique-avec-le-code-1150e/` | `/tarifs` |
| `/index.php/permis-boite-automatique-sans-le-code-800e/` | `/tarifs` |
| `/index.php/forfait-code-450e/` | `/tarifs` |

Note : les 7 anciennes URLs tarifaires pointent toutes vers `/tarifs` (sans ancre). La page `/tarifs` (sous-projet 3) affiche les formules dynamiquement depuis Sanity et n'a pas d'ancres stables par formule (`id` généré, pas de slug fixe par variante) — rediriger vers `/tarifs` seul plutôt que `/tarifs#slug-instable` évite un lien d'ancre cassé. Idem pour `/voitures` et `/voitures-classiques` → `/notre-equipe#notre-flotte` (ancre réelle, existe depuis le sous-projet 2bis).

Note technique Next.js : `redirects()` accepte des `destination` avec fragment (`#ancre`) — confirmé par la doc Next.js, aucune limitation connue.

## 3. Sitemap + robots

- `app/sitemap.ts` : exporte une fonction retournant un `MetadataRoute.Sitemap` listant les 11 pages de contenu (toutes sauf `/studio`), avec `url`, `lastModified` (statique, date de génération), `changeFrequency: "monthly"`, `priority` (1.0 pour `/`, 0.8 pour les pages piliers et `/tarifs`, 0.5 pour légal/réclamations).
- `app/robots.ts` : `rules: { userAgent: "*", allow: "/", disallow: "/studio" }`, `sitemap: "https://www.autoecolemyriam.fr/sitemap.xml"`.

## 4. JSON-LD

- `components/seo/LocalBusinessSchema.tsx` : composant serveur qui rend un `<script type="application/ld+json">` avec un objet `EducationalOrganization` (type schema.org le plus proche d'une auto-école, pas de type dédié) :
  - `name`, `address` (`PostalAddress`, valeurs de `lib/constants.ts`), `telephone`, `email`, `url`.
  - Pas de champ `aggregateRating` (pas de vraies données d'avis agrégées disponibles — en ajouter un avec des valeurs inventées serait un balisage trompeur vis-à-vis de Google).
  - Pas de champ `priceRange` (prix gérés dynamiquement via Sanity, pas de valeur fixe fiable à figer dans le JSON-LD statique).
- Injecté une fois dans `app/layout.tsx` (visible sur toutes les pages).

## Hors périmètre

- Widget avis Google réel (nécessite clé API Google Places, non disponible).
- Compression/optimisation vidéo hero (pas de vidéo dans le projet actuel — l'audit visait l'ancien site).
- Actions Google Business Profile (uniformisation NAP externe, publications) — hors code, action manuelle de la direction.
- Nettoyage sécurité de l'ancien WordPress (audit section 1.4) — ticket séparé, hors ce repo.
- `aggregateRating` / avis chiffrés dans le JSON-LD tant qu'aucune donnée réelle n'est disponible.
