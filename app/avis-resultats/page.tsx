import PageHero from "@/components/content/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avis & Résultats — Auto-École Myriam Agen",
  description: "Taux de réussite et avis de nos élèves à l'auto-école Myriam, Agen.",
};

const TEMOIGNAGES = [
  {
    nom: "Élève (exemple) 1",
    note: 5,
    texte: "Exemple de témoignage — texte fictif à remplacer par un vrai avis client.",
  },
  {
    nom: "Élève (exemple) 2",
    note: 5,
    texte: "Exemple de témoignage — texte fictif à remplacer par un vrai avis client.",
  },
  {
    nom: "Élève (exemple) 3",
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
          {TEMOIGNAGES.map((temoignage) => (
            <div key={temoignage.nom} className="rounded-lg bg-surface p-6">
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
