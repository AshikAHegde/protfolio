import { footer } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-grid bg-ink-950 py-8 text-center">
      <p className="font-mono text-sm text-accent-green">
        {footer.tagline}
      </p>
      <p className="mt-2 text-sm text-text-muted">{footer.copyright}</p>
    </footer>
  );
}
