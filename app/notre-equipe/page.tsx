import PageHero from "@/components/content/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notre équipe — Auto-École Myriam Agen",
  description:
    "Découvrez nos moniteurs diplômés d'État et notre flotte de véhicules manuels et automatiques à Agen.",
};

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
            <div key={moniteur.specialite} className="rounded-lg bg-surface p-6">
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
