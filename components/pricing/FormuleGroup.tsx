import PricingCard from "./PricingCard";

type Formule = {
  title: string;
  price: string;
  highlighted?: boolean;
};

type FormuleGroupProps = {
  title: string;
  formules: Formule[];
};

export default function FormuleGroup({ title, formules }: FormuleGroupProps) {
  return (
    <div className="py-6">
      <h3 className="font-heading text-xl font-semibold text-ink">{title}</h3>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        {formules.map((formule) => (
          <PricingCard
            key={formule.title}
            title={formule.title}
            price={formule.price}
            ctaHref="#formulaire"
            highlighted={formule.highlighted}
          />
        ))}
      </div>
    </div>
  );
}
