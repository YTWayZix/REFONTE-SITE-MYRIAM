type PricingCardProps = {
  title: string;
  price: string;
  ctaHref: string;
  highlighted?: boolean;
};

export default function PricingCard({ title, price, ctaHref, highlighted = false }: PricingCardProps) {
  return (
    <div
      className={`flex-1 rounded-lg border bg-white p-6 ${
        highlighted ? "border-2 border-accent shadow-md" : "border-ink/10"
      }`}
    >
      {highlighted && (
        <p className="mb-2 font-body text-xs font-semibold uppercase tracking-wide text-accent">
          ★ Formule la plus choisie
        </p>
      )}
      <h3 className="font-heading text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 font-heading text-3xl font-bold text-primary">{price}</p>
      <p className="mt-1 font-body text-sm text-ink/60">à partir de 1€/jour</p>
      <a
        href={ctaHref}
        className="mt-4 inline-block w-full rounded-md bg-accent px-4 py-2 text-center font-body text-sm font-semibold text-ink hover:opacity-90"
      >
        Choisir cette formule
      </a>
    </div>
  );
}
