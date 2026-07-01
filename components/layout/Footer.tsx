import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <p className="font-heading text-lg font-semibold">Auto-École Myriam</p>
          <p className="mt-2 font-body text-sm text-surface/80">
            Auto-école à Agen depuis 15 ans. Permis B, Conduite Accompagnée, Boîte Automatique, Code de la route.
          </p>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide">Nos formations</p>
          <ul className="mt-2 space-y-1 font-body text-sm text-surface/80">
            <li><Link href="/permis-b">Permis B</Link></li>
            <li><Link href="/permis-aac">Conduite Accompagnée</Link></li>
            <li><Link href="/permis-boite-auto">Boîte Automatique</Link></li>
            <li><Link href="/code-de-la-route">Code de la route</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide">Infos pratiques</p>
          <ul className="mt-2 space-y-1 font-body text-sm text-surface/80">
            <li>119 Bd de la Liberté, 47000 Agen</li>
            <li><a href="tel:0783201190">📞 07 83 20 11 90</a></li>
            <li>✉️ contact@autoecolemyriam.fr</li>
            <li>Lun-Jeu : 9h-12h / 14h-19h</li>
            <li>Vendredi : 9h-12h</li>
            <li className="italic text-surface/60">Samedi : à confirmer avec la direction</li>
          </ul>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide">Légal</p>
          <ul className="mt-2 space-y-1 font-body text-sm text-surface/80">
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
            <li><Link href="/reclamations">Plan de gestion des réclamations</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
