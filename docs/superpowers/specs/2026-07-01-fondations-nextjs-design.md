# Sous-projet 1 — Fondations Next.js (Design)

**Date :** 2026-07-01
**Contexte :** Refonte complète du site Auto-École Myriam (Agen), basée sur l'audit CenterCloud (`Audit-Refonte-AutoEcoleMyriam.md`). Nouveau code from scratch, remplace l'ancien WordPress/Elementor. Ce document couvre uniquement le sous-projet 1 : fondations techniques et design system. Le contenu réel des pages, l'intégration CMS et le SEO technique font l'objet de sous-projets séparés.

## Décomposition globale du projet

1. **Fondations** (ce document) — scaffold Next.js, design system, layout, squelette de routing.
2. **Pages & copywriting** — contenu réel par page (audit sections 3-4).
3. **CMS (Sanity)** — schémas éditables (tarifs, textes, avis).
4. **SEO technique** — metadata, schema.org, sitemap/robots, redirections 301, widget avis Google.
5. **Hors code — sécurité ancien WordPress** (audit section 1.4) : ticket séparé chez l'hébergeur actuel, non traité dans ce repo.

## Décisions validées

- Stack : Next.js (App Router, TypeScript).
- Styling : Tailwind CSS + composants 21st.dev.
- CMS prévu (sous-projet 3) : Sanity.
- Hébergement : Vercel.
- Prix tarifs : valeurs hautes retenues partout (voir audit section 3.3) :
  - Forfait Code seul : 450 €
  - Permis B sans le code : 1300 €
  - Permis B avec le code : 1450 €
  - AAC sans le code : 1350 €
  - AAC avec le code : 1500 €
  - Boîte Auto sans le code : 950 €
  - Boîte Auto avec le code : 1250 €
- Contenu réel (photos, avis, taux de réussite, n° agrément) : placeholders pour ce sous-projet, à intégrer en sous-projet 2.

## Architecture

- Next.js 14+, App Router, TypeScript strict.
- Tailwind CSS, tokens de couleur/typo alignés sur audit section 2.1-2.2.
- Composants UI sourcés/adaptés depuis 21st.dev, stockés dans `components/ui/`.
- Déploiement cible : Vercel.

## Structure de dossiers

```
app/
  layout.tsx              # root layout : Header + Footer + StickyMobileCTA
  page.tsx                # Accueil
  permis-b/page.tsx
  permis-aac/page.tsx
  permis-boite-auto/page.tsx
  code-de-la-route/page.tsx
  tarifs/page.tsx
  notre-equipe/page.tsx
  avis-resultats/page.tsx
  contact/page.tsx
  mentions-legales/page.tsx
  reclamations/page.tsx
components/
  layout/Header.tsx, Footer.tsx, StickyMobileCTA.tsx
  ui/                     # boutons, cards, badges (21st.dev)
  sections/               # Hero, PricingCards, TrustBadges, etc. — placeholders ici, contenu réel sous-projet 2
lib/
  constants.ts            # NAP, téléphone, tokens de référence
next.config.js            # redirections 301 (stub vide, rempli sous-projet 4)
tailwind.config.ts        # tokens couleur/typo audit
```

Chaque page créée comme squelette (H1 placeholder + structure de sections vides), sans contenu final.

## Design tokens (Tailwind config)

```ts
colors: {
  primary: '#1E4B8F',   // Bleu Confiance — CTA, liens
  accent:  '#F4B400',   // Jaune Signalisation — CTA principal
  success: '#2E9E5B',   // Vert Validation — réussite/avis
  surface: '#F7F8FA',   // Gris Perle — fond
  ink:     '#1B1F27',   // Anthracite — texte
  alert:   '#E1503A',   // Rouge Corail — urgence, usage rare
}
fontFamily: {
  heading: ['Poppins', 'sans-serif'],   // H1-H3
  body: ['Inter', 'sans-serif'],        // corps, min 16px mobile
}
```

## Composants de layout

- **Header.tsx** : logo + nav 6-7 items max (Accueil, Permis B, AAC, Boîte Auto, Code, Tarifs, Contact) + téléphone cliquable (`tel:0783201190`) + CTA "S'inscrire" (jaune accent), sticky au scroll.
- **Footer.tsx** : 4 colonnes (audit section 3.4) — présentation/réseaux ; formations ; infos pratiques (adresse/tél/horaires, avec question ouverture samedi laissée en placeholder à trancher avec la direction) ; légal (mentions/CGV/réclamations).
- **StickyMobileCTA.tsx** : barre collante bas d'écran sur mobile, boutons Appeler + S'inscrire.

## Performance & tooling

- `next/image` partout (avec placeholders), lazy-load des composants lourds (Google Maps, vidéo hero futurs) via dynamic import.
- ESLint + TypeScript strict, Prettier.
- `next/font` pour Poppins/Inter (évite FOUT, garde `font-display: swap`).
- Cible Lighthouse mobile : LCP < 2,5s dès les fondations — pas de blocage par assets non optimisés.

## Hors scope (ce sous-projet)

- Contenu réel des pages (copywriting SEO local, argumentaire ROI) → sous-projet 2.
- Intégration CMS Sanity → sous-projet 3.
- Metadata, schema.org, sitemap, redirections 301 fonctionnelles, widget avis Google → sous-projet 4.
- Nettoyage sécurité de l'ancien site WordPress → hors repo, ticket hébergeur séparé.
