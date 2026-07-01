const BADGES = [
  { label: "Agrément préfectoral", detail: "N° d'agrément à confirmer avec la direction" },
  { label: "Garantie financière", detail: "Fonds des élèves protégés" },
];

export default function TrustBadges() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {BADGES.map((badge) => (
          <div key={badge.label} className="rounded-lg border border-ink/10 bg-white p-4">
            <p className="font-heading text-sm font-semibold text-primary">{badge.label}</p>
            <p className="mt-1 font-body text-sm text-ink/60">{badge.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
