import Link from "next/link";
import { PHONE_HREF } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:py-20">
      <div>
        <h1 className="font-heading text-3xl font-bold text-primary md:text-4xl">
          Passe ton permis à 5 minutes des lycées Palissy et De Baudre
        </h1>
        <p className="mt-4 font-body text-lg text-ink/70">
          Cours de conduite, code de la route et boîte automatique à Agen. Inscription rapide,
          accompagnement personnalisé.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold text-ink hover:opacity-90"
          >
            Je m&apos;inscris en 2 minutes
          </Link>
          <a
            href={PHONE_HREF}
            className="rounded-md border border-primary px-6 py-3 font-body text-sm font-semibold text-primary hover:bg-primary/5"
          >
            📞 Appeler
          </a>
        </div>
        <p className="mt-3 font-body text-sm text-ink/60">Réponse sous 24h · Sans engagement</p>
      </div>
      <div className="flex h-64 items-center justify-center rounded-lg bg-ink/10 font-body text-sm text-ink/50 md:h-80">
        Photo véhicule / équipe (à venir)
      </div>
    </section>
  );
}
