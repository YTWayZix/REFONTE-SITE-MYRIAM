# Pages restantes (sous-projet 2bis) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 9 placeholder pages (Permis B, AAC, Boîte Auto, Code, Notre Équipe, Avis & Résultats, Contact, Mentions légales, Réclamations) with real content per the spec `docs/superpowers/specs/2026-07-01-pages-restantes-design.md`.

**Architecture:** One shared `PageHero` component for the H1/subtitle block, reused across all 9 pages. Each page is a static server component (no data fetching, no CMS) built from existing Tailwind tokens (`text-primary`, `text-ink`, `font-heading`, `font-body`, `bg-surface`, etc.) and the `max-w-6xl px-4 py-16` container pattern already used in `app/tarifs/page.tsx`. Contact page adds a real Google Maps iframe embed (no API key) and a UI-only form matching the `/tarifs` form pattern.

**Tech Stack:** Next.js 16 App Router, TypeScript, React 19, Tailwind CSS v4. No new dependencies.

---

## File Structure

- Create: `components/content/PageHero.tsx` — shared H1 + optional subtitle block.
- Modify: `app/permis-b/page.tsx`, `app/permis-aac/page.tsx`, `app/permis-boite-auto/page.tsx`, `app/code-de-la-route/page.tsx`, `app/notre-equipe/page.tsx`, `app/avis-resultats/page.tsx`, `app/contact/page.tsx`, `app/mentions-legales/page.tsx`, `app/reclamations/page.tsx` — replace placeholder content.
- Reuse: `lib/constants.ts` (`SITE_NAME`, `PHONE_DISPLAY`, `PHONE_HREF`, `EMAIL`, `ADDRESS`).

No tests exist in this project (no test runner configured) — verification is `npm run lint`, `npx tsc --noEmit`, and `npm run build` after each task, following the pattern used in sous-projets 2 and 3.

---

### Task 1: PageHero shared component

**Files:**
- Create: `components/content/PageHero.tsx`

- [ ] **Step 1: Write the component**

```tsx
type PageHeroProps = {
  title: string;
  subtitle?: string;
};

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-16">
      <h1 className="font-heading text-3xl font-bold text-primary">{title}</h1>
      {subtitle ? <p className="mt-4 font-body text-ink/70">{subtitle}</p> : null}
    </div>
  );
}
```

- [ ] **Step 2: Verify types**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/content/PageHero.tsx
git commit -m "feat: add shared PageHero component"
```

---

### Task 2: Permis B page

**Files:**
- Modify: `app/permis-b/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import Link from "next/link";
import PageHero from "@/components/content/PageHero";

export default function PermisBPage() {
  return (
    <>
      <PageHero
        title="Permis B à Agen : code et conduite avec suivi personnalisé"
        subtitle="Une formation complète, du code à l'examen de conduite, avec un suivi individualisé à chaque étape."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-heading text-2xl font-semibold text-ink">
          Combien de temps pour obtenir le permis B à Agen avec Myriam ?
        </h2>
        <p className="mt-4 font-body text-ink/70">
          La durée dépend de votre disponibilité et de votre rythme d&apos;apprentissage. En moyenne,
          nos élèves passent l&apos;examen entre 3 et 6 mois après leur inscription, code compris.
        </p>

        <div id="conditions-inscription" className="mt-10">
          <h2 className="font-heading text-xl font-semibold text-ink">Conditions d&apos;inscription</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-ink/70">
            <li>Avoir 17 ans minimum pour s&apos;inscrire (conduite possible dès 18 ans).</li>
            <li>Pièce d&apos;identité en cours de validité.</li>
            <li>Justificatif de domicile de moins de 3 mois.</li>
            <li>2 photos d&apos;identité aux normes ANTS.</li>
            <li>Attestation de recensement et JDC (pour les moins de 25 ans).</li>
          </ul>
        </div>

        <div id="deroule-formation" className="mt-10">
          <h2 className="font-heading text-xl font-semibold text-ink">Déroulé de la formation</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 font-body text-ink/70">
            <li>Évaluation de départ pour définir votre parcours personnalisé.</li>
            <li>Apprentissage du code de la route (en salle et en ligne).</li>
            <li>Heures de conduite progressives, encadrées par un moniteur diplômé.</li>
            <li>Préparation à l&apos;examen final et passage.</li>
          </ol>
        </div>

        <Link
          href="/tarifs"
          className="mt-10 inline-block rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold text-ink hover:opacity-90"
        >
          Voir les tarifs Permis B
        </Link>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/permis-b/page.tsx
git commit -m "feat: real content for Permis B page"
```

---

### Task 3: Conduite Accompagnée (AAC) page

**Files:**
- Modify: `app/permis-aac/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import Link from "next/link";
import PageHero from "@/components/content/PageHero";

export default function PermisAacPage() {
  return (
    <>
      <PageHero
        title="Conduite Accompagnée (AAC) à Agen dès 15 ans — Réduisez votre période probatoire"
        subtitle="Plus d'heures de pratique, une conduite plus sûre, et une période probatoire réduite de 3 ans à 2 ans."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-heading text-2xl font-semibold text-ink">
          AAC avec ou sans le code : quelle formule choisir ?
        </h2>
        <p className="mt-4 font-body text-ink/70">
          Si vous n&apos;avez pas encore le code, la formule &quot;avec le code&quot; inclut l&apos;apprentissage
          complet. Si vous l&apos;avez déjà obtenu, la formule &quot;sans le code&quot; se concentre directement
          sur la conduite accompagnée.
        </p>

        <div className="mt-10 rounded-lg bg-surface p-6">
          <h2 className="font-heading text-xl font-semibold text-ink">Pourquoi choisir l&apos;AAC ?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-ink/70">
            <li>Période probatoire réduite de 3 ans à 2 ans après l&apos;examen.</li>
            <li>Récupération des points du permis plus rapide.</li>
            <li>Économie sur l&apos;assurance jeune conducteur grâce à l&apos;expérience acquise.</li>
            <li>Conduite dès 15 ans, accompagné d&apos;un adulte référent.</li>
          </ul>
        </div>

        <div id="aac-avec-code" className="mt-10">
          <h2 className="font-heading text-xl font-semibold text-ink">AAC avec le code</h2>
          <p className="mt-4 font-body text-ink/70">
            Formation complète : apprentissage du code, heures de conduite initiales avec un moniteur,
            puis phase de conduite accompagnée avec un adulte référent.
          </p>
        </div>

        <div id="aac-sans-code" className="mt-10">
          <h2 className="font-heading text-xl font-semibold text-ink">AAC sans le code</h2>
          <p className="mt-4 font-body text-ink/70">
            Pour les élèves ayant déjà obtenu le code de la route : heures de conduite initiales avec
            un moniteur, puis phase de conduite accompagnée.
          </p>
        </div>

        <div id="modalites" className="mt-10">
          <h2 className="font-heading text-xl font-semibold text-ink">Modalités pratiques</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-ink/70">
            <li>Rendez-vous préalable en auto-école avant le début de la conduite accompagnée.</li>
            <li>Carnet de conduite à tenir à jour tout au long de la période d&apos;apprentissage.</li>
            <li>Bilan intermédiaire avec un moniteur en cours de parcours.</li>
            <li>Durée minimale de conduite accompagnée : 1 an avant le passage de l&apos;examen.</li>
          </ul>
        </div>

        <Link
          href="/tarifs"
          className="mt-10 inline-block rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold text-ink hover:opacity-90"
        >
          Voir les tarifs AAC
        </Link>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/permis-aac/page.tsx
git commit -m "feat: real content for AAC page"
```

---

### Task 4: Boîte Automatique page

**Files:**
- Modify: `app/permis-boite-auto/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import Link from "next/link";
import PageHero from "@/components/content/PageHero";

export default function PermisBoiteAutoPage() {
  return (
    <>
      <PageHero
        title="Permis Boîte Automatique à Agen : plus rapide, moins de stress"
        subtitle="Une formation plus courte, une conduite simplifiée, et un accès facilité aux métiers de la conduite."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-heading text-2xl font-semibold text-ink">
          Pourquoi choisir la boîte automatique ?
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-ink/70">
          <li>Formation réduite : 13h de conduite au lieu de 20h en boîte manuelle.</li>
          <li>Conduite plus simple : plus de gestion d&apos;embrayage, moins de stress à l&apos;examen.</li>
          <li>Idéal pour reprendre confiance après un échec en boîte manuelle.</li>
        </ul>

        <div className="mt-10 rounded-lg bg-surface p-6">
          <h2 className="font-heading text-xl font-semibold text-ink">Un atout pour l&apos;emploi</h2>
          <p className="mt-4 font-body text-ink/70">
            De plus en plus de véhicules professionnels sont équipés en boîte automatique : livraison,
            VTC, flottes d&apos;entreprise. Le permis boîte automatique élargit vos possibilités
            d&apos;emploi dans ces secteurs en croissance.
          </p>
        </div>

        <Link
          href="/tarifs"
          className="mt-10 inline-block rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold text-ink hover:opacity-90"
        >
          Voir les tarifs Boîte Automatique
        </Link>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/permis-boite-auto/page.tsx
git commit -m "feat: real content for Boite Automatique page"
```

---

### Task 5: Code de la route page

**Files:**
- Modify: `app/code-de-la-route/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import Link from "next/link";
import PageHero from "@/components/content/PageHero";

export default function CodeDeLaRoutePage() {
  return (
    <>
      <PageHero title="Code de la route à Agen : stage intensif 4 jours ou suivi classique" />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <p className="font-body text-sm text-ink/60">
          Taux de réussite à l&apos;examen du code : <strong className="text-ink">XX %</strong>{" "}
          — Source : Ministère de l&apos;Intérieur.
        </p>

        <div id="stage-intensif" className="mt-10">
          <h2 className="font-heading text-xl font-semibold text-ink">Stage intensif 4 jours</h2>
          <p className="mt-4 font-body text-ink/70">
            Idéal si vous voulez obtenir votre code rapidement : 4 jours de révisions intensives en
            groupe, encadrées par un formateur, avec séries d&apos;entraînement quotidiennes.
          </p>
        </div>

        <div id="suivi-parents" className="mt-10">
          <h2 className="font-heading text-2xl font-semibold text-ink">
            Réviser le code à la maison avec un suivi parent en temps réel
          </h2>
          <p className="mt-4 font-body text-ink/70">
            Accès à une plateforme de révision en ligne avec séries d&apos;entraînement illimitées.
            Les parents peuvent suivre la progression de l&apos;élève en temps réel et échanger avec
            l&apos;auto-école sur les points à retravailler.
          </p>
        </div>

        <Link
          href="/tarifs"
          className="mt-10 inline-block rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold text-ink hover:opacity-90"
        >
          Voir le tarif Code
        </Link>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/code-de-la-route/page.tsx
git commit -m "feat: real content for Code de la route page"
```

---

### Task 6: Notre Équipe page

**Files:**
- Modify: `app/notre-equipe/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import PageHero from "@/components/content/PageHero";

const MONITEURS = [
  { nom: "Moniteur à confirmer avec la direction", specialite: "Permis B / AAC" },
  { nom: "Moniteur à confirmer avec la direction", specialite: "Boîte Automatique / Code" },
];

const VEHICULES = [
  { type: "Véhicules manuels", detail: "Flotte de véhicules pour la formation Permis B et AAC." },
  { type: "Véhicules automatiques", detail: "Flotte dédiée à la formation boîte automatique." },
];

export default function NotreEquipePage() {
  return (
    <>
      <PageHero
        title="Notre équipe"
        subtitle="Des moniteurs diplômés à votre écoute, du premier cours de code jusqu'à l'examen."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {MONITEURS.map((moniteur) => (
            <div key={moniteur.nom} className="rounded-lg bg-surface p-6">
              <div className="h-32 w-full rounded-md bg-ink/10" aria-hidden="true" />
              <p className="mt-4 font-heading text-lg font-semibold text-ink">{moniteur.nom}</p>
              <p className="mt-1 font-body text-sm text-ink/70">{moniteur.specialite}</p>
            </div>
          ))}
        </div>

        <div id="notre-flotte" className="mt-12">
          <h2 className="font-heading text-xl font-semibold text-ink">Notre flotte de véhicules</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {VEHICULES.map((vehicule) => (
              <div key={vehicule.type} className="rounded-lg bg-surface p-6">
                <div className="h-32 w-full rounded-md bg-ink/10" aria-hidden="true" />
                <p className="mt-4 font-heading text-lg font-semibold text-ink">{vehicule.type}</p>
                <p className="mt-1 font-body text-sm text-ink/70">{vehicule.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/notre-equipe/page.tsx
git commit -m "feat: real content for Notre Equipe page"
```

---

### Task 7: Avis & Résultats page

**Files:**
- Modify: `app/avis-resultats/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import PageHero from "@/components/content/PageHero";

const TEMOIGNAGES = [
  {
    nom: "Élève (exemple)",
    note: 5,
    texte: "Exemple de témoignage — texte fictif à remplacer par un vrai avis client.",
  },
  {
    nom: "Élève (exemple)",
    note: 5,
    texte: "Exemple de témoignage — texte fictif à remplacer par un vrai avis client.",
  },
  {
    nom: "Élève (exemple)",
    note: 4,
    texte: "Exemple de témoignage — texte fictif à remplacer par un vrai avis client.",
  },
];

export default function AvisResultatsPage() {
  return (
    <>
      <PageHero
        title="Avis & Résultats"
        subtitle="Nos résultats et l'avis de nos élèves."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <p className="font-body text-sm text-ink/60">
          Taux de réussite à l&apos;examen : <strong className="text-ink">XX %</strong> — Source :
          Ministère de l&apos;Intérieur.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {TEMOIGNAGES.map((temoignage, index) => (
            <div key={index} className="rounded-lg bg-surface p-6">
              <p className="font-body text-sm text-accent" aria-label={`${temoignage.note} étoiles`}>
                {"★".repeat(temoignage.note)}
                {"☆".repeat(5 - temoignage.note)}
              </p>
              <p className="mt-3 font-body text-sm italic text-ink/70">&quot;{temoignage.texte}&quot;</p>
              <p className="mt-3 font-body text-sm font-semibold text-ink">{temoignage.nom}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 font-body text-xs text-ink/50">
          Témoignages d&apos;exemple — à remplacer par de vrais avis clients.
        </p>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/avis-resultats/page.tsx
git commit -m "feat: real content for Avis et Resultats page"
```

---

### Task 8: Contact page

**Files:**
- Modify: `app/contact/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import PageHero from "@/components/content/PageHero";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/constants";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contactez l'auto-école Myriam à Agen — Réponse sous 24h" />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-xl font-semibold text-ink">Nos coordonnées</h2>
            <ul className="mt-4 space-y-2 font-body text-sm text-ink/70">
              <li>{ADDRESS}</li>
              <li>
                <a href={PHONE_HREF} className="hover:text-primary">
                  📞 {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-primary">
                  ✉️ {EMAIL}
                </a>
              </li>
              <li>Lun-Jeu : 9h-12h / 14h-19h</li>
              <li>Vendredi : 9h-12h</li>
              <li className="italic text-ink/50">Samedi : à confirmer avec la direction</li>
            </ul>

            <div className="mt-6 overflow-hidden rounded-lg">
              <iframe
                title="Localisation Auto-École Myriam"
                src="https://www.google.com/maps?q=119+Bd+de+la+Libert%C3%A9,+47000+Agen&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div id="formulaire" className="rounded-lg bg-surface p-6">
            <h2 className="font-heading text-xl font-semibold text-ink">Nous écrire</h2>
            <p className="mt-1 font-body text-sm text-ink/60">
              Formulaire à titre indicatif — envoi non actif pour le moment.
            </p>
            <form className="mt-4 grid gap-4">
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
              <select className="rounded-md border border-ink/20 px-3 py-2 font-body text-sm">
                <option>Permis B</option>
                <option>Conduite Accompagnée (AAC)</option>
                <option>Boîte Automatique</option>
                <option>Code de la route</option>
              </select>
              <button
                type="button"
                className="rounded-md bg-accent px-6 py-2 font-body text-sm font-semibold text-ink hover:opacity-90"
              >
                Envoyer ma demande
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/contact/page.tsx
git commit -m "feat: real content for Contact page with map embed"
```

---

### Task 9: Mentions légales page

**Files:**
- Modify: `app/mentions-legales/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import PageHero from "@/components/content/PageHero";
import { EMAIL, SITE_NAME } from "@/lib/constants";

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero title="Mentions légales" />
      <section className="mx-auto max-w-6xl px-4 pb-16 space-y-8">
        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Éditeur du site</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            {SITE_NAME} — Auto-école agréée par la préfecture.
            <br />
            Numéro d&apos;agrément préfectoral : à compléter avec la direction.
            <br />
            SIRET : à compléter avec la direction.
            <br />
            Contact : {EMAIL}
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Garantie financière</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            Organisme garant : à compléter avec la direction.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Hébergement</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            Hébergeur : à compléter avec la direction.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Propriété intellectuelle</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            L&apos;ensemble des contenus de ce site (textes, images, logo) est la propriété de{" "}
            {SITE_NAME}, sauf mention contraire. Toute reproduction sans autorisation est interdite.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Données personnelles</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            Les informations transmises via les formulaires de ce site sont destinées uniquement à{" "}
            {SITE_NAME} pour le traitement de votre demande. Conformément au RGPD, vous disposez d&apos;un
            droit d&apos;accès, de rectification et de suppression de vos données en nous contactant à{" "}
            {EMAIL}.
          </p>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/mentions-legales/page.tsx
git commit -m "feat: real content for Mentions legales page"
```

---

### Task 10: Réclamations page

**Files:**
- Modify: `app/reclamations/page.tsx`

- [ ] **Step 1: Replace content**

```tsx
import PageHero from "@/components/content/PageHero";
import { EMAIL, PHONE_DISPLAY } from "@/lib/constants";

export default function ReclamationsPage() {
  return (
    <>
      <PageHero
        title="Réclamations"
        subtitle="En tant qu'établissement agréé par la préfecture, nous mettons à votre disposition une procédure de réclamation."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 space-y-8">
        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Procédure de réclamation</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            Texte définitif à compléter avec la direction. À titre indicatif : toute réclamation peut
            être adressée par écrit (courrier ou email à {EMAIL}) ou par téléphone au {PHONE_DISPLAY}.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Délai de réponse</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            Délai à compléter avec la direction.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-ink">Médiateur</h2>
          <p className="mt-2 font-body text-sm text-ink/70">
            Coordonnées du médiateur (si applicable) à compléter avec la direction.
          </p>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/reclamations/page.tsx
git commit -m "feat: real content for Reclamations page"
```

---

### Task 11: Full build verification

**Files:** none (verification only)

- [ ] **Step 1: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 2: Run typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Run build**

Run: `npm run build`
Expected: succeeds for all 9 pages (note: `/tarifs` and `/studio` may still fail/warn if `.env.local` Sanity credentials aren't set — this is expected per sous-projet 3, not a regression to fix here).

- [ ] **Step 4: Commit (only if build step required fixes)**

If no fixes were needed, skip this commit — nothing to commit.
