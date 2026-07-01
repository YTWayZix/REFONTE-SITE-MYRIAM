# Sous-projet 2 — Accueil + Tarifs (Design)

**Date :** 2026-07-01
**Contexte :** Suite du sous-projet 1 (fondations Next.js, commit `b1fdffe`/`707b5ff`). Ce document couvre le contenu réel des pages Accueil (`/`) et Tarifs (`/tarifs`). Le reste des pages (Permis B, AAC, Boîte Auto, Code, Notre Équipe, Avis, Contact, légal) est reporté au sous-projet 2bis.

## Périmètre

- Pages traitées : `/` (Accueil), `/tarifs`.
- Réutilise les composants existants : `Header`, `Footer`, `StickyMobileCTA`, tokens Tailwind `@theme` du sous-projet 1.
- Pas de CMS (sous-projet 3), pas d'envoi réel de formulaire, pas de SEO technique (sous-projet 4).

## Page Accueil (`/`)

**Hero** — layout split (texte gauche / image droite) :
- Gauche : H1 "Passe ton permis à 5 minutes des lycées Palissy et De Baudre" (audit 3.2), sous-titre, CTA primaire "Je m'inscris en 2 minutes", CTA secondaire "📞 Appeler" (`tel:` existant), micro-réassurance.
- Droite : image placeholder (véhicule/équipe), remplaçable plus tard par vraie photo sans changer la structure.

**Sections sous le hero :**
1. Pourquoi nous choisir (H2, audit 4.1) — 3-4 arguments clés.
2. Proximité géographique — pictos/blocs lycée, bus, gare.
3. Trust badges — agrément préfectoral (placeholder texte "n° agrément à confirmer"), garantie financière.
4. Aperçu tarifs — résumé court + lien "Voir tous les tarifs" vers `/tarifs`.
5. CTA final — répétition inscription.

## Page Tarifs (`/tarifs`)

Layout groupé par filière (option B validée) : 4 groupes, un par filière (Permis B, Conduite Accompagnée, Boîte Automatique, Code). Chaque groupe affiche 2 cartes côte à côte : sans code / avec code (sauf Code seul : 1 carte).

**Prix (repris du sous-projet 1, valeurs hautes) :**
- Code seul : 450 €
- Permis B sans le code : 1300 € / avec le code : 1450 €
- AAC sans le code : 1350 € / avec le code : 1500 €
- Boîte Auto sans le code : 950 € / avec le code : 1250 €

**Badge :** "★ Formule la plus choisie" sur la carte Permis B avec le code (1450 €).

**CTA carte :** "Choisir cette formule" → ancre/lien vers formulaire de contact (UI seule, pas de soumission réelle ce sous-projet).

**Mention CPF :** affichée mais avec réserve, formulation type "Éligible sous conditions — nous consulter" (l'audit signale un flou sur l'éligibilité réelle, donc pas de promesse ferme).

**Mention financement :** "à partir de 1€/jour" sous le prix de chaque carte (audit).

**H1 :** "Nos tarifs, en toute transparence" + sous-titre rappelant prix TTC, aucun frais caché.

## Composants à créer

- `components/home/Hero.tsx` — layout split, props texte + image placeholder.
- `components/home/TrustBadges.tsx` — liste de badges (agrément, garantie).
- `components/pricing/PricingCard.tsx` — une carte formule (nom, prix, mention financement, CTA, badge optionnel).
- `components/pricing/FormuleGroup.tsx` — un groupe filière (titre + 1-2 `PricingCard`).
- `components/pricing/CpfNotice.tsx` — encart mention CPF avec réserve.

## Hors périmètre

- Contenu réel des 9 autres pages (sous-projet 2bis).
- CMS/édition dynamique des tarifs (sous-projet 3).
- Soumission réelle du formulaire de contact, SEO technique, schema.org, redirections (sous-projet 4).
- Vraies photos (placeholders conservés).
