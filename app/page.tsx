import Link from "next/link";
import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustBadges from "@/components/home/TrustBadges";

export const metadata: Metadata = {
  title: "Auto-École Myriam à Agen — Permis B, AAC, Boîte Auto, Code",
  description:
    "Auto-école à Agen face aux lycées Palissy et De Baudre. Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Devis et inscription en ligne.",
};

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
