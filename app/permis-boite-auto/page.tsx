import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";

export const metadata: Metadata = {
  title: "Permis Boîte Automatique à Agen : plus rapide, moins de stress",
  description:
    "Formation réduite (13h), conduite simplifiée, accès facilité aux métiers de la conduite (VTC, livraison).",
};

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
