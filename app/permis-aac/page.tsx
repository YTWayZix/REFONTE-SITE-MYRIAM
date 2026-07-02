import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";

export const metadata: Metadata = {
  title: "Conduite Accompagnée (AAC) à Agen dès 15 ans",
  description:
    "Réduisez votre période probatoire de 3 ans à 2 ans avec la Conduite Accompagnée à Agen. Formules avec ou sans le code.",
};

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
