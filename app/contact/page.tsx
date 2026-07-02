import PageHero from "@/components/content/PageHero";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contactez l'auto-école Myriam à Agen — Réponse sous 24h",
  description:
    "Contactez l'auto-école Myriam à Agen : téléphone, email, formulaire de contact, plan d'accès.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contactez l'auto-école Myriam à Agen — Réponse sous 24h" />
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-xl font-semibold text-ink">Nos coordonnées</h2>
            <ul className="mt-4 space-y-2 font-body text-sm text-ink/70">
              <li>{ADDRESS}</li>
              <li>
                <a href={PHONE_HREF} className="hover:text-primary">
                  📞 {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-primary">
                  ✉️ {EMAIL}
                </a>
              </li>
              <li>Lun-Jeu : 9h-12h / 14h-19h</li>
              <li>Vendredi : 9h-12h</li>
              <li className="italic text-ink/50">Samedi : à confirmer avec la direction</li>
            </ul>

            <div className="mt-6 overflow-hidden rounded-lg">
              <iframe
                title="Localisation Auto-École Myriam"
                src="https://www.google.com/maps?q=119+Bd+de+la+Libert%C3%A9,+47000+Agen&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div id="formulaire" className="rounded-lg bg-surface p-6">
            <h2 className="font-heading text-xl font-semibold text-ink">Nous écrire</h2>
            <p className="mt-1 font-body text-sm text-ink/60">
              Formulaire à titre indicatif — envoi non actif pour le moment.
            </p>
            <form className="mt-4 grid gap-4">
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
              <select className="rounded-md border border-ink/20 px-3 py-2 font-body text-sm">
                <option>Permis B</option>
                <option>Conduite Accompagnée (AAC)</option>
                <option>Boîte Automatique</option>
                <option>Code de la route</option>
              </select>
              <button
                type="button"
                className="rounded-md bg-accent px-6 py-2 font-body text-sm font-semibold text-ink hover:opacity-90"
              >
                Envoyer ma demande
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
