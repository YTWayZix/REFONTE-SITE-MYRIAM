# SEO technique (sous-projet 4) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add per-page metadata, real 301 redirects from the old WordPress URLs, `sitemap.xml`/`robots.txt`, and JSON-LD structured data, per `docs/superpowers/specs/2026-07-02-seo-technique-design.md`.

**Architecture:** Each `page.tsx` gains an `export const metadata: Metadata` block (Next.js App Router native metadata API — no new dependency). `next.config.ts` gets a full `redirects()` table. Two new files, `app/sitemap.ts` and `app/robots.ts`, use Next.js's built-in `MetadataRoute` types to generate `/sitemap.xml` and `/robots.txt` at build time. A new `components/seo/LocalBusinessSchema.tsx` server component renders a `<script type="application/ld+json">` and is mounted once in `app/layout.tsx`.

**Tech Stack:** Next.js 16 App Router (`Metadata`, `MetadataRoute.Sitemap`, `MetadataRoute.Robots`), TypeScript. No new npm dependencies.

---

## File Structure

- Modify: `app/page.tsx`, `app/permis-b/page.tsx`, `app/permis-aac/page.tsx`, `app/permis-boite-auto/page.tsx`, `app/code-de-la-route/page.tsx`, `app/tarifs/page.tsx`, `app/notre-equipe/page.tsx`, `app/avis-resultats/page.tsx`, `app/contact/page.tsx`, `app/mentions-legales/page.tsx`, `app/reclamations/page.tsx` — add `metadata` export to each.
- Modify: `next.config.ts` — fill in the `redirects()` array.
- Create: `app/sitemap.ts`.
- Create: `app/robots.ts`.
- Create: `components/seo/LocalBusinessSchema.tsx`.
- Modify: `app/layout.tsx` — mount `LocalBusinessSchema`, add root `metadataBase` + title template.
- Reuse: `lib/constants.ts` (`SITE_NAME`, `PHONE_DISPLAY`, `EMAIL`, `ADDRESS`) for the JSON-LD component.

No test runner is configured in this project (consistent with sous-projets 2/3/2bis). Verification is `npm run lint`, `npx tsc --noEmit`, and `npm run build` (the `/tarifs` and `/studio` routes are expected to still fail at build time without real Sanity credentials — this is a pre-existing, documented limitation from sous-projet 3, not something to fix here).

---

### Task 1: Root layout metadata base + JSON-LD component

**Files:**
- Create: `components/seo/LocalBusinessSchema.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Write the JSON-LD component**

```tsx
import { ADDRESS, EMAIL, PHONE_DISPLAY, SITE_NAME } from "@/lib/constants";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    url: "https://www.autoecolemyriam.fr",
    telephone: PHONE_DISPLAY,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS,
      addressLocality: "Agen",
      postalCode: "47000",
      addressCountry: "FR",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

- [ ] **Step 2: Wire it into the root layout and add metadataBase + title template**

Current `app/layout.tsx` has this metadata block:

```tsx
export const metadata: Metadata = {
  title: "Auto-École Myriam — Agen",
  description: "Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route à Agen.",
};
```

Replace it with:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL("https://www.autoecolemyriam.fr"),
  title: {
    default: "Auto-École Myriam à Agen — Permis B, AAC, Boîte Auto, Code",
    template: "%s | Auto-École Myriam",
  },
  description:
    "Auto-école à Agen face aux lycées Palissy et De Baudre. Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Devis et inscription en ligne.",
};
```

Add the import at the top of `app/layout.tsx`:

```tsx
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
```

Mount `<LocalBusinessSchema />` inside `<body>`, before `<Header />`:

```tsx
      <body className={`${poppins.variable} ${inter.variable} font-body text-ink bg-surface`}>
        <LocalBusinessSchema />
        <Header />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add components/seo/LocalBusinessSchema.tsx app/layout.tsx
git commit -m "feat: add JSON-LD schema and root metadata base"
```

---

### Task 2: Metadata for Accueil, Permis B, AAC, Boîte Auto, Code

**Files:**
- Modify: `app/page.tsx:1` (add import + export after existing imports)
- Modify: `app/permis-b/page.tsx:1`
- Modify: `app/permis-aac/page.tsx:1`
- Modify: `app/permis-boite-auto/page.tsx:1`
- Modify: `app/code-de-la-route/page.tsx:1`

- [ ] **Step 1: Accueil — add after the last import in `app/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auto-École Myriam à Agen — Permis B, AAC, Boîte Auto, Code",
  description:
    "Auto-école à Agen face aux lycées Palissy et De Baudre. Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Devis et inscription en ligne.",
};
```

Note: `app/page.tsx` is the root `/` route — its title matches the root layout default, that's expected (the title template only applies to pages with a distinct title; `/` reuses the site default).

- [ ] **Step 2: Permis B — add after the last import in `app/permis-b/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Permis B à Agen : code et conduite avec suivi personnalisé",
  description:
    "Formation complète au Permis B à Agen : code, heures de conduite, examen. Suivi personnalisé, moniteurs diplômés d'État.",
};
```

- [ ] **Step 3: AAC — add after the last import in `app/permis-aac/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conduite Accompagnée (AAC) à Agen dès 15 ans",
  description:
    "Réduisez votre période probatoire de 3 ans à 2 ans avec la Conduite Accompagnée à Agen. Formules avec ou sans le code.",
};
```

- [ ] **Step 4: Boîte Auto — add after the last import in `app/permis-boite-auto/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Permis Boîte Automatique à Agen : plus rapide, moins de stress",
  description:
    "Formation réduite (13h), conduite simplifiée, accès facilité aux métiers de la conduite (VTC, livraison).",
};
```

- [ ] **Step 5: Code — add after the last import in `app/code-de-la-route/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Code de la route à Agen : stage intensif 4 jours ou suivi classique",
  description:
    "Révisez le code de la route à Agen : stage intensif 4 jours ou suivi classique avec accès parent en temps réel.",
};
```

- [ ] **Step 6: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 7: Commit**

```bash
git add app/page.tsx app/permis-b/page.tsx app/permis-aac/page.tsx app/permis-boite-auto/page.tsx app/code-de-la-route/page.tsx
git commit -m "feat: add metadata to Accueil and formation pages"
```

---

### Task 3: Metadata for Tarifs, Notre Équipe, Avis, Contact, Mentions légales, Réclamations

**Files:**
- Modify: `app/tarifs/page.tsx:1`
- Modify: `app/notre-equipe/page.tsx:1`
- Modify: `app/avis-resultats/page.tsx:1`
- Modify: `app/contact/page.tsx:1`
- Modify: `app/mentions-legales/page.tsx:1`
- Modify: `app/reclamations/page.tsx:1`

- [ ] **Step 1: Tarifs — add after the last import in `app/tarifs/page.tsx` (before `export const revalidate = 60;`)**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarifs auto-école à Agen — Permis B, AAC, Boîte Auto, Code",
  description:
    "Tous nos tarifs en toute transparence : Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Prix TTC.",
};
```

- [ ] **Step 2: Notre Équipe — add after the last import in `app/notre-equipe/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notre équipe — Auto-École Myriam Agen",
  description:
    "Découvrez nos moniteurs diplômés d'État et notre flotte de véhicules manuels et automatiques à Agen.",
};
```

- [ ] **Step 3: Avis & Résultats — add after the last import in `app/avis-resultats/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avis & Résultats — Auto-École Myriam Agen",
  description: "Taux de réussite et avis de nos élèves à l'auto-école Myriam, Agen.",
};
```

- [ ] **Step 4: Contact — add after the last import in `app/contact/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contactez l'auto-école Myriam à Agen — Réponse sous 24h",
  description:
    "Contactez l'auto-école Myriam à Agen : téléphone, email, formulaire de contact, plan d'accès.",
};
```

- [ ] **Step 5: Mentions légales — add after the last import in `app/mentions-legales/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — Auto-École Myriam",
  description:
    "Mentions légales de l'auto-école Myriam : éditeur, hébergeur, propriété intellectuelle, données personnelles.",
};
```

- [ ] **Step 6: Réclamations — add after the last import in `app/reclamations/page.tsx`**

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Réclamations — Auto-École Myriam",
  description:
    "Procédure de réclamation de l'auto-école Myriam, établissement agréé par la préfecture.",
};
```

- [ ] **Step 7: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 8: Commit**

```bash
git add app/tarifs/page.tsx app/notre-equipe/page.tsx app/avis-resultats/page.tsx app/contact/page.tsx app/mentions-legales/page.tsx app/reclamations/page.tsx
git commit -m "feat: add metadata to Tarifs, Notre Equipe, Avis, Contact and legal pages"
```

---

### Task 4: 301 redirects

**Files:**
- Modify: `next.config.ts`

- [ ] **Step 1: Replace the entire content of `next.config.ts`**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.php/", destination: "/", permanent: true },
      { source: "/index.php/nous-contacter/", destination: "/contact", permanent: true },
      { source: "/index.php/notre-equipe/", destination: "/notre-equipe", permanent: true },
      { source: "/index.php/programme-de-formation/", destination: "/permis-b", permanent: true },
      { source: "/index.php/code/", destination: "/code-de-la-route", permanent: true },
      { source: "/index.php/voitures/", destination: "/notre-equipe#notre-flotte", permanent: true },
      {
        source: "/index.php/voitures-classiques/",
        destination: "/notre-equipe#notre-flotte",
        permanent: true,
      },
      {
        source: "/index.php/notice-aac-et-cs/",
        destination: "/permis-aac#modalites",
        permanent: true,
      },
      { source: "/index.php/conduite-accompagnee/", destination: "/permis-aac", permanent: true },
      {
        source: "/index.php/critere/",
        destination: "/permis-b#conditions-inscription",
        permanent: true,
      },
      {
        source: "/index.php/plan-de-gestion-des-reclamations/",
        destination: "/reclamations",
        permanent: true,
      },
      { source: "/index.php/reglements/", destination: "/mentions-legales", permanent: true },
      {
        source: "/index.php/permis-b-avec-le-code-1390e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/permis-b-sans-le-code-1150e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/conduite-accompagnee-avec-le-code-1420e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/conduite-accompagnee-sans-le-code-1250e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/permis-boite-automatique-avec-le-code-1150e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/permis-boite-automatique-sans-le-code-800e/",
        destination: "/tarifs",
        permanent: true,
      },
      { source: "/index.php/forfait-code-450e/", destination: "/tarifs", permanent: true },
    ];
  },
};

export default nextConfig;
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add next.config.ts
git commit -m "feat: implement 301 redirects from old WordPress URLs"
```

---

### Task 5: Sitemap and robots.txt

**Files:**
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`

- [ ] **Step 1: Write `app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.autoecolemyriam.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-07-02");

  return [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    {
      url: `${BASE_URL}/permis-b`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/permis-aac`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/permis-boite-auto`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/code-de-la-route`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${BASE_URL}/tarifs`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${BASE_URL}/notre-equipe`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/avis-resultats`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${BASE_URL}/mentions-legales`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/reclamations`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
```

Note: `new Date("2026-07-02")` is a fixed literal date (the date this plan was written), not `Date.now()` — this keeps the sitemap output deterministic across builds, which is fine for a static marketing site without frequent content changes.

- [ ] **Step 2: Write `app/robots.ts`**

```ts
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.autoecolemyriam.fr";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/studio",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add app/sitemap.ts app/robots.ts
git commit -m "feat: add sitemap.xml and robots.txt"
```

---

### Task 6: Final verification pass

**Files:** none (verification only)

- [ ] **Step 1: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 2: Run typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Run build**

Run: `npm run build`
Expected: `/tarifs` and `/studio` may still fail/warn without real Sanity credentials (pre-existing, expected per sous-projet 3 — not a regression to fix here). All other routes, plus `/sitemap.xml` and `/robots.txt`, should build successfully.

- [ ] **Step 4: Spot-check redirects and sitemap content**

Run: `npx tsc --noEmit && node -e "const c = require('./next.config.ts')" 2>/dev/null || true`

This isn't a real runtime check (TS config isn't directly requireable), so instead grep the file to confirm the count of redirect entries matches the spec table (18 entries):

Run: `grep -c "source:" next.config.ts`
Expected: `18`

- [ ] **Step 5: Commit (only if fixes were needed)**

If no fixes were needed, skip this commit — nothing to commit.
