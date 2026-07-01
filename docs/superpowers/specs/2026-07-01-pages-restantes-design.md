# Sous-projet 2bis — Pages restantes (Design)

**Date :** 2026-07-01
**Contexte :** Suite des sous-projets 1 (fondations), 2 (Accueil + Tarifs) et 3 (CMS Sanity pour Tarifs). Ce document couvre le contenu réel des 9 pages restantes, actuellement des placeholders posés au sous-projet 1 : Permis B, AAC, Boîte Auto, Code, Notre Équipe, Avis & Résultats, Contact, Mentions légales, Réclamations.

## Périmètre

- Pages traitées : `/permis-b`, `/permis-aac`, `/permis-boite-auto`, `/code-de-la-route`, `/notre-equipe`, `/avis-resultats`, `/contact`, `/mentions-legales`, `/reclamations`.
- Réutilise Header/Footer/StickyMobileCTA/tokens Tailwind existants.
- Pas de CMS pour ces pages (Sanity reste limité aux tarifs, sous-projet 3). Contenu codé en dur.
- Pas de widget Google Avis réel (nécessite API/clé Google Places, hors périmètre). Avis affichés = placeholders textuels.
- Contact : vraie carte Google Maps embarquée (iframe standard, adresse réelle, pas de clé API requise), lazy-load.
- Mentions légales / Réclamations : structure complète, valeurs légales réelles (SIRET, n° agrément préfectoral, assureur garantie financière) affichées comme placeholders explicites "à compléter avec la direction" — l'utilisateur les remplira lui-même dans le code une fois disponibles.

## Composant partagé

`components/content/PageHero.tsx` — bloc H1 + sous-titre optionnel, utilisé en tête de chaque page de ce sous-projet pour cohérence visuelle (remplace la répétition d'un même bloc de titre sur 9 pages).

## Détail par page

### Permis B (`/permis-b`)
- H1 : "Permis B à Agen : code et conduite avec suivi personnalisé" (audit 4.1).
- H2 : "Combien de temps pour obtenir le permis B à Agen avec Myriam ?"
- Section ancrée `#conditions-inscription` : conditions d'accès (âge, pièces à fournir).
- Section ancrée `#deroule-formation` : déroulé (code, heures de conduite, examen).
- CTA vers `/tarifs`.

### Conduite Accompagnée — AAC (`/permis-aac`)
- H1 : "Conduite Accompagnée (AAC) à Agen dès 15 ans — Réduisez votre période probatoire".
- H2 : "AAC avec ou sans le code : quelle formule choisir ?"
- Argument ROI (audit 4.2) : réduction période probatoire 3 ans → 2 ans, récupération des points plus vite, économie assurance jeune conducteur.
- Sections ancrées `#aac-avec-code`, `#aac-sans-code`, `#modalites` (infos pratiques issues de l'ancienne page "Notice AAC et CS").
- CTA vers `/tarifs`.

### Boîte Automatique (`/permis-boite-auto`)
- H1 : "Permis Boîte Automatique à Agen : plus rapide, moins de stress".
- Argumentaire dédié : durée de formation réduite (13h vs 20h), facilité de conduite, argument marché de l'emploi (audit 4.2 : livraison, VTC, flottes d'entreprise).
- CTA vers `/tarifs`.

### Code de la route (`/code-de-la-route`)
- H1 : "Code de la route à Agen : stage intensif 4 jours ou suivi classique".
- H2 : "Réviser le code à la maison avec un suivi parent en temps réel".
- Taux de réussite officiel affiché en haut de page — valeur placeholder (ex. "XX %"), mention "Source : Ministère de l'Intérieur" conservée à côté même en placeholder pour rappeler le format attendu.
- Sections ancrées `#stage-intensif` et `#suivi-parents`.
- CTA vers `/tarifs`.

### Notre Équipe (`/notre-equipe`)
- Présentation de l'équipe de moniteurs (noms/photos en placeholder, pas de vraie photo disponible).
- Section ancrée `#notre-flotte` : présentation des véhicules (manuel/automatique), fusion des anciennes pages "Voitures" et "Voitures classiques" (audit 1.2).

### Avis & Résultats (`/avis-resultats`)
- Nouvelle page (absente de l'ancien site, audit 1.3/4.3).
- Taux de réussite officiel (placeholder, même valeur que sur `/code-de-la-route` pour cohérence).
- 2-3 cartes témoignages placeholder (nom générique, note étoiles, court texte fictif marqué comme exemple).
- Pas de widget Google Avis réel dans ce sous-projet (nécessite une clé API Google Places — hors périmètre technique actuel).

### Contact (`/contact`)
- H1 : "Contactez l'auto-école Myriam à Agen — Réponse sous 24h" (audit 4.1).
- Formulaire court (Nom, Téléphone, Formule souhaitée) — UI seule, même pattern que le formulaire de `/tarifs` (pas d'envoi réel).
- Carte Google Maps réelle en iframe (adresse : 119 Bd de la Liberté, 47000 Agen), chargée en lazy-load (`loading="lazy"` sur l'iframe).
- Coordonnées (téléphone, email, adresse, horaires) reprises de `lib/constants.ts`.

### Mentions légales (`/mentions-legales`)
- Structure complète : éditeur du site, hébergeur, SIRET, numéro d'agrément préfectoral, propriété intellectuelle, données personnelles.
- Chaque valeur réelle non disponible est affichée comme placeholder explicite, ex. : "SIRET : [à compléter avec la direction]".

### Réclamations (`/reclamations`)
- Page dédiée obligatoire (agrément préfectoral, audit 1.2/3.4).
- Structure : procédure de réclamation, délai de réponse, coordonnées du médiateur si applicable — contenu réel en placeholder explicite, structure prête à recevoir le texte final fourni par la direction.

## Hors périmètre

- Widget Google Avis réel (nécessite clé API Google Places).
- CMS/édition dynamique de ces pages (restent statiques, contrairement aux tarifs).
- Vraies photos équipe/véhicules (placeholders visuels, cohérent avec la décision globale "Placeholders partout").
- Rédaction juridique finale des mentions légales et du plan de réclamations (structure fournie, texte définitif à la charge de la direction/juriste).
- Envoi réel du formulaire de contact (UI seule, comme `/tarifs`).
