import FormuleGroup from "@/components/pricing/FormuleGroup";
import CpfNotice from "@/components/pricing/CpfNotice";
import { getFormules } from "@/lib/sanity/client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarifs auto-école à Agen — Permis B, AAC, Boîte Auto, Code",
  description:
    "Tous nos tarifs en toute transparence : Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route. Prix TTC.",
};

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
