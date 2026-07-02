import PageHero from "@/components/content/PageHero";
import { EMAIL, PHONE_DISPLAY } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Réclamations — Auto-École Myriam",
  description:
    "Procédure de réclamation de l'auto-école Myriam, établissement agréé par la préfecture.",
};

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
