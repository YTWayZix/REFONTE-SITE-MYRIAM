type PageHeroProps = {
  title: string;
  subtitle?: string;
};

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-16">
      <h1 className="font-heading text-3xl font-bold text-primary">{title}</h1>
      {subtitle ? <p className="mt-4 font-body text-ink/70">{subtitle}</p> : null}
    </div>
  );
}
