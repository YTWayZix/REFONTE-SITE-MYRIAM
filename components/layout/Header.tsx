import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/permis-b", label: "Permis B" },
  { href: "/permis-aac", label: "AAC" },
  { href: "/permis-boite-auto", label: "Boîte Auto" },
  { href: "/code-de-la-route", label: "Code" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-heading text-xl font-semibold text-primary">
          Auto-École Myriam
        </Link>
        <nav className="hidden gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body text-sm text-ink hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="tel:0783201190"
            className="hidden font-body text-sm font-medium text-primary md:inline"
          >
            📞 07 83 20 11 90
          </a>
          <Link
            href="/contact"
            className="rounded-md bg-accent px-4 py-2 font-body text-sm font-semibold text-ink hover:opacity-90"
          >
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </header>
  );
}
