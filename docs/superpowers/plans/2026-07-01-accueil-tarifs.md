# Sous-projet 2 — Accueil + Tarifs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the placeholder `/` and `/tarifs` pages with real content per `docs/superpowers/specs/2026-07-01-accueil-tarifs-design.md`.

**Architecture:** Server components only (no client state needed). New components under `components/home/` and `components/pricing/`. Pages import components and assemble sections. No test framework exists in this project (no Jest/Vitest configured) — verification uses `npm run build`, `npm run lint`, and manual dev-server checks (`curl`) instead of unit tests, consistent with how sous-projet 1 was verified.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4 (`@theme` tokens already defined in `app/globals.css`), existing `lib/constants.ts` for NAP data.

---

## Reference: existing code the engineer needs

`lib/constants.ts` (already exists, do not modify):
```ts
export const SITE_NAME = "Auto-École Myriam";
export const PHONE_DISPLAY = "07 83 20 11 90";
export const PHONE_HREF = "tel:0783201190";
export const EMAIL = "contact@autoecolemyriam.fr";
export const ADDRESS = "119 Bd de la Liberté, 47000 Agen";
```

Design tokens (`app/globals.css`, already exists, do not modify) expose Tailwind classes: `bg-primary`, `text-primary`, `bg-accent`, `text-accent`, `bg-success`, `bg-surface`, `text-ink`, `bg-alert`, `font-heading`, `font-body`.

`components/layout/Header.tsx` and `Footer.tsx` already render nav/CTA — pages only need their own content, layout wiring (`app/layout.tsx`) is done.

---

### Task 1: Hero component

**Files:**
- Create: `components/home/Hero.tsx`

- [ ] **Step 1: Write the component**

```tsx
import Link from "next/link";
import { PHONE_HREF } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:py-20">
      <div>
        <h1 className="font-heading text-3xl font-bold text-primary md:text-4xl">
          Passe ton permis à 5 minutes des lycées Palissy et De Baudre
        </h1>
        <p className="mt-4 font-body text-lg text-ink/70">
          Cours de conduite, code de la route et boîte automatique à Agen. Inscription rapide,
          accompagnement personnalisé.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold text-ink hover:opacity-90"
          >
            Je m&apos;inscris en 2 minutes
          </Link>
          <a
            href={PHONE_HREF}
            className="rounded-md border border-primary px-6 py-3 font-body text-sm font-semibold text-primary hover:bg-primary/5"
          >
            📞 Appeler
          </a>
        </div>
        <p className="mt-3 font-body text-sm text-ink/60">Réponse sous 24h · Sans engagement</p>
      </div>
      <div className="flex h-64 items-center justify-center rounded-lg bg-ink/10 font-body text-sm text-ink/50 md:h-80">
        Photo véhicule / équipe (à venir)
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `Hero.tsx`

- [ ] **Step 3: Commit**

```bash
git add components/home/Hero.tsx
git commit -m "feat: add Hero component for Accueil page"
```

---

### Task 2: TrustBadges component

**Files:**
- Create: `components/home/TrustBadges.tsx`

- [ ] **Step 1: Write the component**

```tsx
const BADGES = [
  { label: "Agrément préfectoral", detail: "N° d'agrément à confirmer avec la direction" },
  { label: "Garantie financière", detail: "Fonds des élèves protégés" },
];

export default function TrustBadges() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {BADGES.map((badge) => (
          <div key={badge.label} className="rounded-lg border border-ink/10 bg-white p-4">
            <p className="font-heading text-sm font-semibold text-primary">{badge.label}</p>
            <p className="mt-1 font-body text-sm text-ink/60">{badge.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `TrustBadges.tsx`

- [ ] **Step 3: Commit**

```bash
git add components/home/TrustBadges.tsx
git commit -m "feat: add TrustBadges component"
```

---

### Task 3: Accueil page assembly

**Files:**
- Modify: `app/page.tsx` (replace entire placeholder content)

- [ ] **Step 1: Replace the file**

```tsx
import Link from "next/link";
import Hero from "@/components/home/Hero";
import TrustBadges from "@/components/home/TrustBadges";

const WHY_US = [
  "Taux de réussite au-dessus de la moyenne départementale",
  "Véhicules récents, boîte manuelle et automatique",
  "Suivi personnalisé, disponibilités flexibles",
  "Tarifs transparents, aucun frais caché",
];

const PROXIMITY = [
  { label: "Lycée Palissy", detail: "5 min à pied" },
  { label: "Lycée De Baudre", detail: "5 min à pied" },
  { label: "Gare d'Agen", detail: "10 min en bus" },
];

export default function AccueilPage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="font-heading text-2xl font-bold text-primary">Pourquoi nous choisir</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {WHY_US.map((item) => (
            <li key={item} className="font-body text-ink/70">
              ✓ {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="font-heading text-2xl font-bold text-primary">À deux pas de chez vous</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {PROXIMITY.map((item) => (
            <div key={item.label} className="rounded-lg bg-white p-4 text-center">
              <p className="font-heading text-sm font-semibold text-ink">{item.label}</p>
              <p className="mt-1 font-body text-sm text-ink/60">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <TrustBadges />

      <section className="mx-auto max-w-6xl px-4 py-8 text-center">
        <h2 className="font-heading text-2xl font-bold text-primary">Des tarifs clairs, sans surprise</h2>
        <p className="mt-2 font-body text-ink/70">
          Permis B, conduite accompagnée, boîte automatique, code de la route.
        </p>
        <Link
          href="/tarifs"
          className="mt-4 inline-block font-body text-sm font-semibold text-primary underline"
        >
          Voir tous les tarifs
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 text-center">
        <h2 className="font-heading text-2xl font-bold text-primary">Prêt à démarrer ?</h2>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold text-ink hover:opacity-90"
        >
          Je m&apos;inscris
        </Link>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: build succeeds, no TypeScript/ESLint errors for `app/page.tsx`

- [ ] **Step 3: Verify in dev server**

Run: `npm run dev` (background), then `curl -s http://localhost:3000/ | grep "Passe ton permis"`
Expected: match found (confirms H1 renders)

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: real content for Accueil page (hero, why-us, proximity, trust badges, CTAs)"
```

---

### Task 4: PricingCard component

**Files:**
- Create: `components/pricing/PricingCard.tsx`

- [ ] **Step 1: Write the component**

```tsx
type PricingCardProps = {
  title: string;
  price: string;
  ctaHref: string;
  highlighted?: boolean;
};

export default function PricingCard({ title, price, ctaHref, highlighted = false }: PricingCardProps) {
  return (
    <div
      className={`flex-1 rounded-lg border bg-white p-6 ${
        highlighted ? "border-2 border-accent shadow-md" : "border-ink/10"
      }`}
    >
      {highlighted && (
        <p className="mb-2 font-body text-xs font-semibold uppercase tracking-wide text-accent">
          ★ Formule la plus choisie
        </p>
      )}
      <h3 className="font-heading text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 font-heading text-3xl font-bold text-primary">{price}</p>
      <p className="mt-1 font-body text-sm text-ink/60">à partir de 1€/jour</p>
      <a
        href={ctaHref}
        className="mt-4 inline-block w-full rounded-md bg-accent px-4 py-2 text-center font-body text-sm font-semibold text-ink hover:opacity-90"
      >
        Choisir cette formule
      </a>
    </div>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `PricingCard.tsx`

- [ ] **Step 3: Commit**

```bash
git add components/pricing/PricingCard.tsx
git commit -m "feat: add PricingCard component"
```

---

### Task 5: FormuleGroup component

**Files:**
- Create: `components/pricing/FormuleGroup.tsx`

- [ ] **Step 1: Write the component**

```tsx
import PricingCard from "./PricingCard";

type Formule = {
  title: string;
  price: string;
  highlighted?: boolean;
};

type FormuleGroupProps = {
  title: string;
  formules: Formule[];
};

export default function FormuleGroup({ title, formules }: FormuleGroupProps) {
  return (
    <div className="py-6">
      <h3 className="font-heading text-xl font-semibold text-ink">{title}</h3>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        {formules.map((formule) => (
          <PricingCard
            key={formule.title}
            title={formule.title}
            price={formule.price}
            ctaHref="#formulaire"
            highlighted={formule.highlighted}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `FormuleGroup.tsx`

- [ ] **Step 3: Commit**

```bash
git add components/pricing/FormuleGroup.tsx
git commit -m "feat: add FormuleGroup component"
```

---

### Task 6: CpfNotice component

**Files:**
- Create: `components/pricing/CpfNotice.tsx`

- [ ] **Step 1: Write the component**

```tsx
export default function CpfNotice() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <p className="rounded-md bg-primary/5 p-4 font-body text-sm text-ink/70">
        <strong>Financement CPF :</strong> éligible sous conditions — nous consulter pour vérifier
        votre situation.
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `CpfNotice.tsx`

- [ ] **Step 3: Commit**

```bash
git add components/pricing/CpfNotice.tsx
git commit -m "feat: add CpfNotice component"
```

---

### Task 7: Tarifs page assembly

**Files:**
- Modify: `app/tarifs/page.tsx` (replace entire placeholder content)

- [ ] **Step 1: Replace the file**

```tsx
import FormuleGroup from "@/components/pricing/FormuleGroup";
import CpfNotice from "@/components/pricing/CpfNotice";

const GROUPS = [
  {
    title: "Permis B",
    formules: [
      { title: "Sans le code", price: "1300 €" },
      { title: "Avec le code", price: "1450 €", highlighted: true },
    ],
  },
  {
    title: "Conduite Accompagnée (AAC)",
    formules: [
      { title: "Sans le code", price: "1350 €" },
      { title: "Avec le code", price: "1500 €" },
    ],
  },
  {
    title: "Boîte Automatique",
    formules: [
      { title: "Sans le code", price: "950 €" },
      { title: "Avec le code", price: "1250 €" },
    ],
  },
  {
    title: "Code de la route",
    formules: [{ title: "Code seul", price: "450 €" }],
  },
];

export default function TarifsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Nos tarifs, en toute transparence</h1>
      <p className="mt-4 font-body text-ink/70">
        Prix TTC, aucun frais caché. Chaque formule inclut l&apos;évaluation de départ et le suivi
        personnalisé.
      </p>

      {GROUPS.map((group) => (
        <FormuleGroup key={group.title} title={group.title} formules={group.formules} />
      ))}

      <div className="mt-4">
        <CpfNotice />
      </div>

      <div id="formulaire" className="mt-12 rounded-lg bg-white p-6">
        <h2 className="font-heading text-xl font-semibold text-ink">Choisir votre formule</h2>
        <p className="mt-1 font-body text-sm text-ink/60">
          Formulaire à titre indicatif — envoi non actif pour le moment.
        </p>
        <form className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Nom"
            className="rounded-md border border-ink/20 px-3 py-2 font-body text-sm"
          />
          <input
            type="tel"
            placeholder="Téléphone"
            className="rounded-md border border-ink/20 px-3 py-2 font-body text-sm"
          />
          <input
            type="email"
            placeholder="Email"
            className="rounded-md border border-ink/20 px-3 py-2 font-body text-sm sm:col-span-2"
          />
          <select className="rounded-md border border-ink/20 px-3 py-2 font-body text-sm sm:col-span-2">
            <option>Permis B avec le code</option>
            <option>Permis B sans le code</option>
            <option>AAC avec le code</option>
            <option>AAC sans le code</option>
            <option>Boîte Automatique avec le code</option>
            <option>Boîte Automatique sans le code</option>
            <option>Code seul</option>
          </select>
          <button
            type="button"
            className="rounded-md bg-accent px-6 py-2 font-body text-sm font-semibold text-ink hover:opacity-90 sm:col-span-2"
          >
            Envoyer ma demande
          </button>
        </form>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: build succeeds, no TypeScript/ESLint errors for `app/tarifs/page.tsx`

- [ ] **Step 3: Verify in dev server**

Run: `npm run dev` (background), then `curl -s http://localhost:3000/tarifs | grep "1450"`
Expected: match found (confirms highlighted Permis B price renders)

- [ ] **Step 4: Commit**

```bash
git add app/tarifs/page.tsx
git commit -m "feat: real content for Tarifs page (grouped pricing, badge, CPF notice, contact form UI)"
```

---

### Task 8: Final verification pass

**Files:** none (verification only)

- [ ] **Step 1: Full build**

Run: `npm run build`
Expected: exits 0, no errors/warnings

- [ ] **Step 2: Lint**

Run: `npm run lint`
Expected: exits 0, no errors

- [ ] **Step 3: Manual route check**

Run dev server, `curl -s http://localhost:3000/ -o /dev/null -w "%{http_code}"` and same for `/tarifs`
Expected: both return `200`

- [ ] **Step 4: Confirm badge appears exactly once**

Run: `curl -s http://localhost:3000/tarifs | grep -c "Formule la plus choisie"`
Expected: `1`

- [ ] **Step 5: Commit (if any fixes were needed)**

```bash
git add -A
git commit -m "fix: address issues found in final verification pass"
```

(Skip this commit if no changes were needed.)

---

## Self-Review Notes

- **Spec coverage:** Hero (Task 1/3), TrustBadges (Task 2/3), WhyUs/Proximity/aperçu tarifs/CTA final (inline in Task 3), PricingCard/FormuleGroup/CpfNotice (Tasks 4-6), grouped Tarifs layout + badge + CPF reservation wording + 1€/jour mention + contact form UI (Task 7) — all spec sections covered.
- **Placeholder scan:** none found — all steps contain full code.
- **Type consistency:** `PricingCard` props (`title`, `price`, `ctaHref`, `highlighted?`) match usage in `FormuleGroup`. `Formule` type in `FormuleGroup` matches the `GROUPS` data shape in Task 7.
- **No unit tests:** project has no test runner configured; verification relies on `tsc --noEmit`, `next build`, `next lint`, and `curl` checks against the dev server, matching how sous-projet 1 was verified.
