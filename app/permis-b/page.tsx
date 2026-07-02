import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";

export const metadata: Metadata = {
  title: "Permis B à Agen : code et conduite avec suivi personnalisé",
  description:
    "Formation complète au Permis B à Agen : code, heures de conduite, examen. Suivi personnalisé, moniteurs diplômés d'État.",
};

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
