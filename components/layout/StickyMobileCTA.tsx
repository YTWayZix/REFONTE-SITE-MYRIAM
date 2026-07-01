export default function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex md:hidden">
      <a
        href="tel:0783201190"
        className="flex-1 bg-primary py-3 text-center font-body text-sm font-semibold text-white"
      >
        📞 Appeler
      </a>
      <a
        href="/contact"
        className="flex-1 bg-accent py-3 text-center font-body text-sm font-semibold text-ink"
      >
        S&apos;inscrire
      </a>
    </div>
  );
}
