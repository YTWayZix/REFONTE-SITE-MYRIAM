import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";

export const metadata: Metadata = {
  title: "Code de la route à Agen : stage intensif 4 jours ou suivi classique",
  description:
    "Révisez le code de la route à Agen : stage intensif 4 jours ou suivi classique avec accès parent en temps réel.",
};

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
