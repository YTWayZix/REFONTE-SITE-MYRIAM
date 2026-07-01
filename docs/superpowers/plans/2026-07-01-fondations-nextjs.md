# Fondations Next.js — Auto-École Myriam — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the new Next.js site for Auto-École Myriam with the design system (colors, fonts), core layout components (Header, Footer, sticky mobile CTA), and a routing skeleton for all pages defined in the audit's silo architecture.

**Architecture:** Next.js 14+ App Router, TypeScript, Tailwind CSS. Each route is a placeholder page under `app/`. Layout components live under `components/layout/`. No real content, no CMS, no SEO metadata yet — those are separate sub-projects. Verification here is build/lint success and visual confirmation via dev server, not unit tests (this is UI scaffolding, not business logic).

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, next/font (Poppins, Inter).

---

### Task 1: Scaffold Next.js project

**Files:**
- Create: entire project root (`package.json`, `tsconfig.json`, `app/`, etc. via `create-next-app`)

- [ ] **Step 1: Run create-next-app**

Run (from `C:\Users\Ytway\Desktop\PROJET DEV WEB\myriamautoécole`):
```bash
npx create-next-app@latest . --typescript --tailwind --app --eslint --src-dir=false --import-alias "@/*" --use-npm
```
When prompted to use in a non-empty directory (there's already a `.git` and `docs/`), confirm yes.

- [ ] **Step 2: Verify dev server starts**

Run: `npm run dev`
Expected: Server starts on `http://localhost:3000`, default Next.js starter page loads without errors. Stop server (Ctrl+C) after confirming.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js project with TypeScript and Tailwind"
```

---

### Task 2: Design tokens in Tailwind config

**Files:**
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Replace theme.extend with audit color/font tokens**

Open `tailwind.config.ts` and set the `theme.extend` block:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E4B8F",
        accent: "#F4B400",
        success: "#2E9E5B",
        surface: "#F7F8FA",
        ink: "#1B1F27",
        alert: "#E1503A",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 2: Verify config loads**

Run: `npm run build`
Expected: Build succeeds with no Tailwind config errors.

- [ ] **Step 3: Commit**

```bash
git add tailwind.config.ts
git commit -m "feat: add design tokens (colors, fonts) to Tailwind config"
```

---

### Task 3: Fonts via next/font

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Wire Poppins and Inter via next/font/google**

Replace the font import section and `<html>`/`<body>` tags in `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Auto-École Myriam — Agen",
  description: "Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route à Agen.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} ${inter.variable} font-body text-ink bg-surface`}>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Verify fonts render**

Run: `npm run dev`, open `http://localhost:3000`, open browser devtools → Elements → confirm `<body>` has classes `--font-poppins`/`--font-inter` variables set and computed font-family is Inter for body text.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: wire Poppins and Inter fonts via next/font"
```

---

### Task 4: Header component

**Files:**
- Create: `components/layout/Header.tsx`

- [ ] **Step 1: Write Header component**

```tsx
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/permis-b", label: "Permis B" },
  { href: "/permis-aac", label: "AAC" },
  { href: "/permis-boite-auto", label: "Boîte Auto" },
  { href: "/code-de-la-route", label: "Code" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-heading text-xl font-semibold text-primary">
          Auto-École Myriam
        </Link>
        <nav className="hidden gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body text-sm text-ink hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="tel:0783201190"
            className="hidden font-body text-sm font-medium text-primary md:inline"
          >
            📞 07 83 20 11 90
          </a>
          <Link
            href="/contact"
            className="rounded-md bg-accent px-4 py-2 font-body text-sm font-semibold text-ink hover:opacity-90"
          >
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Verify no TypeScript errors**

Run: `npx tsc --noEmit`
Expected: No errors referencing `Header.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/layout/Header.tsx
git commit -m "feat: add Header layout component"
```

---

### Task 5: Footer component

**Files:**
- Create: `components/layout/Footer.tsx`

- [ ] **Step 1: Write Footer component**

```tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <p className="font-heading text-lg font-semibold">Auto-École Myriam</p>
          <p className="mt-2 font-body text-sm text-surface/80">
            Auto-école à Agen depuis 15 ans. Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route.
          </p>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide">Nos formations</p>
          <ul className="mt-2 space-y-1 font-body text-sm text-surface/80">
            <li><Link href="/permis-b">Permis B</Link></li>
            <li><Link href="/permis-aac">Conduite Accompagnée</Link></li>
            <li><Link href="/permis-boite-auto">Boîte Automatique</Link></li>
            <li><Link href="/code-de-la-route">Code de la route</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide">Infos pratiques</p>
          <ul className="mt-2 space-y-1 font-body text-sm text-surface/80">
            <li>119 Bd de la Liberté, 47000 Agen</li>
            <li><a href="tel:0783201190">📞 07 83 20 11 90</a></li>
            <li>✉️ contact@autoecolemyriam.fr</li>
            <li>Lun-Jeu : 9h-12h / 14h-19h</li>
            <li>Vendredi : 9h-12h</li>
            <li className="italic text-surface/60">Samedi : à confirmer avec la direction</li>
          </ul>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide">Légal</p>
          <ul className="mt-2 space-y-1 font-body text-sm text-surface/80">
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
            <li><Link href="/reclamations">Plan de gestion des réclamations</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify no TypeScript errors**

Run: `npx tsc --noEmit`
Expected: No errors referencing `Footer.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/layout/Footer.tsx
git commit -m "feat: add Footer layout component"
```

---

### Task 6: Sticky mobile CTA component

**Files:**
- Create: `components/layout/StickyMobileCTA.tsx`

- [ ] **Step 1: Write StickyMobileCTA component**

```tsx
export default function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex md:hidden">
      <a
        href="tel:0783201190"
        className="flex-1 bg-primary py-3 text-center font-body text-sm font-semibold text-white"
      >
        📞 Appeler
      </a>
      <a
        href="/contact"
        className="flex-1 bg-accent py-3 text-center font-body text-sm font-semibold text-ink"
      >
        S&apos;inscrire
      </a>
    </div>
  );
}
```

- [ ] **Step 2: Verify no TypeScript errors**

Run: `npx tsc --noEmit`
Expected: No errors referencing `StickyMobileCTA.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/layout/StickyMobileCTA.tsx
git commit -m "feat: add sticky mobile CTA component"
```

---

### Task 7: Wire layout components into root layout

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Import and render Header/Footer/StickyMobileCTA**

Update the `RootLayout` function body in `app/layout.tsx`:

```tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} ${inter.variable} font-body text-ink bg-surface`}>
        <Header />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
```

(`pb-16` on `<main>` reserves space so the sticky mobile CTA doesn't overlap page content on small screens.)

- [ ] **Step 2: Verify visually**

Run: `npm run dev`, open `http://localhost:3000`. Confirm Header appears at top with nav + phone + "S'inscrire" button, Footer at bottom with 4 columns. Resize browser to mobile width (< 768px) and confirm sticky bottom bar (Appeler / S'inscrire) appears and nav collapses.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: wire Header, Footer, and sticky mobile CTA into root layout"
```

---

### Task 8: Route skeletons for all pages

**Files:**
- Modify: `app/page.tsx` (Accueil, already exists from scaffold — replace content)
- Create: `app/permis-b/page.tsx`
- Create: `app/permis-aac/page.tsx`
- Create: `app/permis-boite-auto/page.tsx`
- Create: `app/code-de-la-route/page.tsx`
- Create: `app/tarifs/page.tsx`
- Create: `app/notre-equipe/page.tsx`
- Create: `app/avis-resultats/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `app/mentions-legales/page.tsx`
- Create: `app/reclamations/page.tsx`

- [ ] **Step 1: Create a shared placeholder page shell**

Each page uses the same minimal shape — one exported default function with an `<h1>` and a placeholder note. Write each file exactly as follows.

`app/page.tsx`:
```tsx
export default function AccueilPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">
        Auto-École Myriam — Accueil
      </h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/permis-b/page.tsx`:
```tsx
export default function PermisBPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Permis B</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/permis-aac/page.tsx`:
```tsx
export default function PermisAacPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Conduite Accompagnée (AAC)</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/permis-boite-auto/page.tsx`:
```tsx
export default function PermisBoiteAutoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Permis Boîte Automatique</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/code-de-la-route/page.tsx`:
```tsx
export default function CodeDeLaRoutePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Code de la Route</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/tarifs/page.tsx`:
```tsx
export default function TarifsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Nos Tarifs</h1>
      <p className="mt-4 font-body text-ink/70">Pricing cards à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/notre-equipe/page.tsx`:
```tsx
export default function NotreEquipePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Notre Équipe & Véhicules</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/avis-resultats/page.tsx`:
```tsx
export default function AvisResultatsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Avis & Résultats</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/contact/page.tsx`:
```tsx
export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Contact / Inscription</h1>
      <p className="mt-4 font-body text-ink/70">Formulaire à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/mentions-legales/page.tsx`:
```tsx
export default function MentionsLegalesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Mentions Légales</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

`app/reclamations/page.tsx`:
```tsx
export default function ReclamationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Plan de Gestion des Réclamations</h1>
      <p className="mt-4 font-body text-ink/70">Contenu réel à venir (sous-projet 2).</p>
    </section>
  );
}
```

- [ ] **Step 2: Verify all routes resolve**

Run: `npm run dev`, then visit each URL and confirm each renders its `<h1>` without 404:
`/`, `/permis-b`, `/permis-aac`, `/permis-boite-auto`, `/code-de-la-route`, `/tarifs`, `/notre-equipe`, `/avis-resultats`, `/contact`, `/mentions-legales`, `/reclamations`.

- [ ] **Step 3: Commit**

```bash
git add app/
git commit -m "feat: add placeholder pages for full site route skeleton"
```

---

### Task 9: Shared constants (NAP)

**Files:**
- Create: `lib/constants.ts`

- [ ] **Step 1: Write constants file**

```ts
export const SITE_NAME = "Auto-École Myriam";
export const PHONE_DISPLAY = "07 83 20 11 90";
export const PHONE_HREF = "tel:0783201190";
export const EMAIL = "contact@autoecolemyriam.fr";
export const ADDRESS = "119 Bd de la Liberté, 47000 Agen";
```

- [ ] **Step 2: Verify no TypeScript errors**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add lib/constants.ts
git commit -m "feat: add shared NAP constants"
```

---

### Task 10: next.config.js redirects stub

**Files:**
- Modify: `next.config.js` (or `next.config.ts` if scaffold generated that — use whichever `create-next-app` created)

- [ ] **Step 1: Add empty redirects array with a comment marking sous-projet 4**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Redirections 301 des anciennes URLs /index.php/... — à remplir en sous-projet 4 (SEO technique).
    return [];
  },
};

module.exports = nextConfig;
```

- [ ] **Step 2: Verify build succeeds**

Run: `npm run build`
Expected: Build completes with no errors.

- [ ] **Step 3: Commit**

```bash
git add next.config.js
git commit -m "chore: add redirects stub in next.config.js for future 301 rules"
```

---

### Task 11: Final verification pass

**Files:** none (verification only)

- [ ] **Step 1: Run lint**

Run: `npm run lint`
Expected: No errors (warnings acceptable if pre-existing from scaffold).

- [ ] **Step 2: Run full build**

Run: `npm run build`
Expected: Build succeeds, all 11 routes listed in the build output.

- [ ] **Step 3: Manual visual check**

Run: `npm run dev`, open `http://localhost:3000` in a desktop-width browser, then resize to mobile width (< 768px). Confirm:
- Header sticky on scroll, nav visible desktop / hidden mobile
- Footer 4 columns visible desktop, stacked mobile
- Sticky mobile CTA bar visible only on mobile width
- All colors match tokens (blue header links/logo, yellow CTA buttons)

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: complete sous-projet 1 fondations Next.js" --allow-empty
```
