import Link from 'next/link';
import { VeyrheimMark } from '@/components/brand-mark';

const FOOTER_LINKS = [
  { label: 'Documentation', href: '/docs' },
  { label: 'Quickstart', href: '/docs/quickstart' },
  { label: 'CLI & codegen', href: '/docs/tooling/cli-and-codegen' },
  { label: 'ADRs', href: '/docs/architecture/adrs' },
  { label: 'llms.txt', href: '/llms.txt' },
] as const;

export function LandingFooter() {
  return (
    <footer className="border-t border-fd-border">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:border-x lg:border-fd-border lg:px-10">
        <div className="flex items-center gap-3">
          <VeyrheimMark size={20} />
          <div className="text-sm">
            <span className="font-semibold text-fd-foreground">Veyrheim</span>
            <span className="ml-2 text-fd-muted-foreground">MIT License</span>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/Veyrheim/veyrheim"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
