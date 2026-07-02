import PageHero from "@/components/content/PageHero";
import { EMAIL, SITE_NAME } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — Auto-École Myriam",
  description:
    "Mentions légales de l'auto-école Myriam : éditeur, hébergeur, propriété intellectuelle, données personnelles.",
};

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
