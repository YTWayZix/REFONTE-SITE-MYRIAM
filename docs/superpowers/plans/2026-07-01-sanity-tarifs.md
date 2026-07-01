# Sous-projet 3 — CMS Sanity pour Tarifs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the pricing formulas on `/tarifs` editable via an embedded Sanity Studio, replacing the hardcoded `GROUPS` array from sous-projet 2 with a live CMS fetch.

**Architecture:** Sanity v3 embedded in the existing Next.js app via `next-sanity`. A single `formule` document type holds each pricing row. `/tarifs` becomes an async server component that fetches formules with `export const revalidate = 60` (ISR). Studio lives at `/studio`. No webhook, no other content type.

**Tech Stack:** `sanity`, `next-sanity`, `@sanity/vision` (Vision plugin for testing GROQ queries in Studio), existing Next.js 16 App Router / TypeScript project.

---

## Reference: existing code the engineer needs

`components/pricing/FormuleGroup.tsx` (already exists, do not modify):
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

`app/tarifs/page.tsx` (current state from sous-projet 2, will be modified in Task 7):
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

`tsconfig.json` already has path alias `@/*` → `./*` — use `@/lib/...`, `@/sanity/...` imports.

`.gitignore` already ignores `.env*` — no change needed there.

---

### Task 1: Install Sanity dependencies

**Files:**
- Modify: `package.json` (via npm install, not manual edit)

- [ ] **Step 1: Install packages**

Run: `npm install sanity next-sanity @sanity/vision`
Expected: exits 0, `package.json` now lists `sanity`, `next-sanity`, `@sanity/vision` under `dependencies`.

- [ ] **Step 2: Verify install**

Run: `npm ls sanity next-sanity @sanity/vision`
Expected: all three print a resolved version, no `UNMET DEPENDENCY` errors.

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add Sanity CMS dependencies"
```

---

### Task 2: Sanity env config + local env template

**Files:**
- Create: `sanity/env.ts`
- Create: `.env.local.example`

- [ ] **Step 1: Write env config**

```ts
export const apiVersion = "2026-07-01";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
```

- [ ] **Step 2: Write env template**

```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
```

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `sanity/env.ts`

- [ ] **Step 4: Commit**

```bash
git add sanity/env.ts .env.local.example
git commit -m "feat: add Sanity env config and local env template"
```

---

### Task 3: Formule schema

**Files:**
- Create: `sanity/schemaTypes/formule.ts`
- Create: `sanity/schemaTypes/index.ts`

- [ ] **Step 1: Write the schema**

```ts
import { defineField, defineType } from "sanity";

export const formule = defineType({
  name: "formule",
  title: "Formule",
  type: "document",
  fields: [
    defineField({
      name: "filiere",
      title: "Filière",
      type: "string",
      options: {
        list: [
          { title: "Permis B", value: "Permis B" },
          { title: "Conduite Accompagnée (AAC)", value: "Conduite Accompagnée (AAC)" },
          { title: "Boîte Automatique", value: "Boîte Automatique" },
          { title: "Code de la route", value: "Code de la route" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "variante",
      title: "Variante",
      type: "string",
      description: 'Ex : "Sans le code", "Avec le code", "Code seul"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "prix",
      title: "Prix (€)",
      type: "number",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "misEnAvant",
      title: "Mettre en avant (badge)",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { filiere: "filiere", variante: "variante", prix: "prix" },
    prepare({ filiere, variante, prix }) {
      return { title: `${filiere} — ${variante}`, subtitle: `${prix} €` };
    },
  },
});
```

- [ ] **Step 2: Register the schema**

```ts
import { formule } from "./formule";

export const schemaTypes = [formule];
```

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `sanity/schemaTypes`

- [ ] **Step 4: Commit**

```bash
git add sanity/schemaTypes/formule.ts sanity/schemaTypes/index.ts
git commit -m "feat: add formule schema for Sanity"
```

---

### Task 4: Sanity Studio config

**Files:**
- Create: `sanity.config.ts` (project root)

- [ ] **Step 1: Write the config**

```ts
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
});
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `sanity.config.ts`

- [ ] **Step 3: Commit**

```bash
git add sanity.config.ts
git commit -m "feat: add Sanity Studio config"
```

---

### Task 5: Embedded Studio route

**Files:**
- Create: `app/studio/[[...tool]]/page.tsx`

- [ ] **Step 1: Write the route**

```tsx
import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: succeeds, `/studio` listed among the routes (dynamic catch-all).

- [ ] **Step 3: Commit**

```bash
git add "app/studio/[[...tool]]/page.tsx"
git commit -m "feat: embed Sanity Studio at /studio"
```

---

### Task 6: Sanity client + getFormules helper

**Files:**
- Create: `lib/sanity/client.ts`

- [ ] **Step 1: Write the client**

```ts
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

export type Formule = {
  _id: string;
  filiere: string;
  variante: string;
  prix: number;
  misEnAvant?: boolean;
};

export async function getFormules(): Promise<Formule[]> {
  return client.fetch(
    `*[_type == "formule"] | order(filiere asc, prix asc){ _id, filiere, variante, prix, misEnAvant }`
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors referencing `lib/sanity/client.ts`

- [ ] **Step 3: Commit**

```bash
git add lib/sanity/client.ts
git commit -m "feat: add Sanity client and getFormules query helper"
```

---

### Task 7: Wire Tarifs page to Sanity

**Files:**
- Modify: `app/tarifs/page.tsx` (replace entire content, shown in full under "Reference" above for the pre-change version)

- [ ] **Step 1: Replace the file**

```tsx
import FormuleGroup from "@/components/pricing/FormuleGroup";
import CpfNotice from "@/components/pricing/CpfNotice";
import { getFormules } from "@/lib/sanity/client";

export const revalidate = 60;

const FILIERE_ORDER = [
  "Permis B",
  "Conduite Accompagnée (AAC)",
  "Boîte Automatique",
  "Code de la route",
];

export default async function TarifsPage() {
  const formules = await getFormules();

  const groups = FILIERE_ORDER.map((filiere) => ({
    title: filiere,
    formules: formules
      .filter((f) => f.filiere === filiere)
      .map((f) => ({
        title: f.variante,
        price: `${f.prix} €`,
        highlighted: f.misEnAvant,
      })),
  })).filter((group) => group.formules.length > 0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Nos tarifs, en toute transparence</h1>
      <p className="mt-4 font-body text-ink/70">
        Prix TTC, aucun frais caché. Chaque formule inclut l&apos;évaluation de départ et le suivi
        personnalisé.
      </p>

      {groups.map((group) => (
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
Expected: succeeds. Note: without real Sanity credentials in `.env.local`, `getFormules()` may fail at build time for a fully static page — if the build errors on `/tarifs` due to missing project ID, that's expected without credentials; document this in the commit message and proceed (the user will supply real credentials before deploying). If `npm run build` fails specifically because `projectId` is empty, verify the error is that (not a code bug), then run `npm run lint` and `npx tsc --noEmit` instead to confirm the code itself is correct.

- [ ] **Step 3: Commit**

```bash
git add app/tarifs/page.tsx
git commit -m "feat: fetch tarifs from Sanity instead of hardcoded data"
```

---

### Task 8: Final verification pass

**Files:** none (verification only)

- [ ] **Step 1: Lint and typecheck**

Run: `npm run lint && npx tsc --noEmit`
Expected: both exit 0, no errors.

- [ ] **Step 2: Confirm no hardcoded prices remain**

Run: `grep -n "1450" app/tarifs/page.tsx`
Expected: no output (the literal price no longer appears in the page — it now comes from Sanity).

- [ ] **Step 3: Confirm Studio route exists**

Run: `ls "app/studio/[[...tool]]"`
Expected: lists `page.tsx`.

- [ ] **Step 4: Document credential setup in README (if a README exists) or confirm .env.local.example is present**

Run: `cat .env.local.example`
Expected: shows the two `NEXT_PUBLIC_SANITY_*` keys.

- [ ] **Step 5: Commit (if any fixes were needed)**

```bash
git add -A
git commit -m "fix: address issues found in final verification pass"
```

(Skip this commit if no changes were needed.)

---

## Self-Review Notes

- **Spec coverage:** setup instructions (Task 2's `.env.local.example`), `formule` schema with all 4 fields (Task 3), embedded Studio at `/studio` (Tasks 4-5), Tarifs page fetching from Sanity with `revalidate = 60` (Task 7), `FormuleGroup`/`PricingCard` unchanged (confirmed — Task 7 imports them as-is), CpfNotice and contact form unchanged and still present (Task 7 code retains them verbatim from sous-projet 2). All spec sections covered.
- **Placeholder scan:** none found — all steps contain full code. Task 7 Step 2 note about build behavior without real credentials is a documented, expected condition, not a TODO.
- **Type consistency:** `Formule` type in `lib/sanity/client.ts` (`filiere`, `variante`, `prix`, `misEnAvant?`) matches the schema fields defined in Task 3 and the mapping used in Task 7's `TarifsPage`. `FormuleGroup`'s expected shape (`{ title, price, highlighted? }`) matches the `.map()` transform in Task 7.
- **No unit tests:** consistent with sous-projets 1 and 2, this project has no test runner configured — verification relies on `tsc --noEmit`, `next build`, `next lint`, and direct inspection.
- **Known limitation carried into Task 8:** the dataset will be empty until the user manually enters formules in the Studio after deployment — this is called out in the spec's "Hors périmètre" section and is expected, not a bug.
