import Link from 'next/link';
import { BenchmarkGrid } from '@/components/landing/benchmark-grid';
import { CliCommandBar } from '@/components/landing/cli-command-bar';
import { CodeWindow, renderHighlightedCode } from '@/components/landing/code-window';
import { FaqAccordion } from '@/components/landing/faq-accordion';
import {
  HeroContractPreview,
  type RenderedHeroTab,
} from '@/components/landing/hero-contract-preview';
import { LandingFooter } from '@/components/landing/landing-footer';
import { ProjectTree } from '@/components/landing/project-tree';
import { SectionRail } from '@/components/landing/section-rail';
import {
  BENCHMARK_METRICS,
  CAPABILITY_GROUPS,
  FAQ_ITEMS,
  HERO_CLI_COMMAND,
  HERO_PREVIEW_TABS,
  NAV_SECTIONS,
  PROJECT_SLICE_ENTRIES,
  SHOWCASE_BANDS,
} from '@/lib/landing-data';

export default async function HomePage() {
  const renderedHeroTabs: RenderedHeroTab[] = await Promise.all(
    HERO_PREVIEW_TABS.map(async (tab) => ({
      id: tab.id,
      label: tab.label,
      filename: tab.filename,
      badge: tab.badge,
      code: tab.code,
      content: await renderHighlightedCode(tab.code, tab.lang),
    })),
  );

  return (
    <div className="min-h-screen bg-fd-background text-fd-foreground">
      <main className="mx-auto max-w-[1280px] lg:border-x lg:border-fd-border">
        <section className="px-6 py-14 sm:py-18 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12">
            <div className="max-w-[52ch]">
              <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-fd-foreground sm:text-5xl lg:text-[3.25rem]">
                Compile-time JSON-LD and Hydra APIs for Rust.
              </h1>

              <p className="mt-5 text-base leading-[1.68] text-fd-muted-foreground sm:text-[1.0625rem]">
                Veyrheim compiles pure Rust resource contracts into HTTP pipelines, Hydra
                hypermedia responses, OpenAPI 3.1 schemas, and HTTP-cached endpoints with zero
                persistence attributes on your resources.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/docs/quickstart"
                  className="inline-flex h-11 items-center justify-center rounded-[4px] bg-[var(--vh-cta-bg)] px-5 text-sm font-semibold text-[var(--vh-cta-ink)] transition-colors hover:bg-[var(--vh-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
                >
                  Start quickstart
                </Link>
                <Link
                  href="/docs"
                  className="inline-flex h-11 items-center justify-center rounded-[4px] border border-fd-border bg-fd-card px-5 text-sm font-medium text-fd-foreground transition-colors hover:border-[var(--vh-bronze-500)] hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
                >
                  Read the documentation
                </Link>
              </div>

              <CliCommandBar command={HERO_CLI_COMMAND} />

              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-fd-border pt-6 text-xs sm:text-sm tabular-nums">
                <div>
                  <dt className="text-fd-muted-foreground">MSRV</dt>
                  <dd className="mt-0.5 font-semibold text-fd-foreground">Rust 1.94</dd>
                </div>
                <div>
                  <dt className="text-fd-muted-foreground">Wire format</dt>
                  <dd className="mt-0.5 font-semibold text-fd-foreground">JSON-LD &amp; Hydra</dd>
                </div>
                <div>
                  <dt className="text-fd-muted-foreground">Overhead</dt>
                  <dd className="mt-0.5 font-semibold text-fd-foreground">&lt;1 µs vs raw router</dd>
                </div>
              </dl>
            </div>

            <div className="min-w-0">
              <HeroContractPreview tabs={renderedHeroTabs} />
            </div>
          </div>
        </section>

        <div className="border-t border-fd-border xl:grid xl:grid-cols-[216px_minmax(0,1fr)]">
          <SectionRail sections={NAV_SECTIONS} />

          <div className="min-w-0 divide-y divide-fd-border">
            <section id="framework" className="scroll-mt-20 px-6 py-14 lg:px-10 lg:py-16">
              <div className="max-w-[60ch]">
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fd-foreground sm:text-[1.75rem]">
                  Everything wired from one contract.
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-fd-muted-foreground">
                  Explore the 10-crate workspace by concern. Every subsystem shares the same
                  compile-time resource metadata.
                </p>
              </div>

              <div className="mt-10 divide-y divide-fd-border border-t border-fd-border">
                {CAPABILITY_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-10"
                  >
                    <h3 className="text-sm font-semibold text-fd-foreground">{group.category}</h3>
                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fd-ring"
                        >
                          <span className="text-[15px] font-semibold text-fd-foreground transition-colors group-hover:text-fd-primary motion-reduce:transition-none">
                            {item.title}
                          </span>
                          <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">
                            {item.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {SHOWCASE_BANDS.map((band) => (
              <section key={band.id} id={band.id} className="scroll-mt-20 px-6 py-14 lg:px-10 lg:py-16">
                <div className="max-w-[62ch]">
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fd-foreground sm:text-[1.75rem]">
                    {band.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-fd-muted-foreground">
                    {band.lead}
                  </p>
                </div>

                <div className="mt-10 divide-y divide-fd-border border-t border-fd-border">
                  {band.items.map((item) => (
                    <div
                      key={item.title}
                      className="grid grid-cols-1 items-start gap-8 py-9 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] xl:gap-10"
                    >
                      <div className="max-w-[44ch]">
                        <h3 className="text-lg font-semibold tracking-[-0.015em] text-fd-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-fd-muted-foreground">
                          {item.description}
                        </p>
                        <Link
                          href={item.href}
                          className="mt-4 inline-flex items-center text-sm font-medium text-fd-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
                        >
                          {item.linkLabel}
                        </Link>
                      </div>

                      <div className="min-w-0">
                        <CodeWindow
                          filename={item.filename}
                          badge={item.badge}
                          lang={item.lang}
                          code={item.code}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section id="tooling" className="scroll-mt-20 px-6 py-14 lg:px-10 lg:py-16">
              <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
                <div className="max-w-[48ch]">
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fd-foreground sm:text-[1.75rem]">
                    Built for vertical slices and coding agents.
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-fd-muted-foreground">
                    The veyrheim CLI ships 41 commands with prefix abbreviations, 13 interactive
                    make:* generators with in-place updates and diff previews, SQL migrations,
                    TypeScript SDK generation, and machine-readable inspection commands such as
                    veyrheim route:list --format json.
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-fd-muted-foreground">
                    Every resource lives in one vertical folder, and this documentation site serves
                    static /llms.txt and /llms-full.txt endpoints so editors and coding agents can
                    read exact framework APIs without scraping HTML.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
                    <Link
                      href="/docs/tooling/cli-and-codegen"
                      className="text-fd-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
                    >
                      Explore CLI and codegen
                    </Link>
                    <Link
                      href="/docs/project-structure"
                      className="text-fd-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
                    >
                      Read project structure
                    </Link>
                  </div>
                </div>

                <div className="min-w-0">
                  <ProjectTree entries={PROJECT_SLICE_ENTRIES} />
                </div>
              </div>
            </section>

            <section id="benchmarks" className="scroll-mt-20 px-6 py-14 lg:px-10 lg:py-16">
              <div className="max-w-[62ch]">
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fd-foreground sm:text-[1.75rem]">
                  Near-zero framework overhead.
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-fd-muted-foreground">
                  Static resource metadata and compile-time DTO generation keep request handling
                  within a microsecond of a hand-written HTTP router.
                </p>
              </div>

              <div className="mt-8">
                <BenchmarkGrid metrics={BENCHMARK_METRICS} />
              </div>

              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-fd-border pt-5 text-xs text-fd-muted-foreground sm:flex-row sm:items-center">
                <p>
                  Measured with make bench (crates/veyrheim/benches/http_overhead.rs) on Apple
                  Silicon, rustc 1.100.1, release bench profile, in-memory store.
                </p>
                <Link
                  href="/docs/tooling/benchmarks"
                  className="shrink-0 font-medium text-fd-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
                >
                  Full benchmark methodology
                </Link>
              </div>
            </section>

            <section id="faq" className="scroll-mt-20 px-6 py-14 lg:px-10 lg:py-16">
              <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-12">
                <div>
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fd-foreground sm:text-[1.75rem]">
                    Frequently asked questions.
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-fd-muted-foreground">
                    Architectural decisions and constraints documented in{' '}
                    <Link
                      href="/docs/architecture/adrs"
                      className="font-medium text-fd-primary underline-offset-4 hover:underline"
                    >
                      the ADR log
                    </Link>
                    .
                  </p>
                </div>

                <div>
                  <FaqAccordion items={FAQ_ITEMS} />
                </div>
              </div>
            </section>

            <section className="px-6 py-14 lg:px-10 lg:py-16">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-[54ch]">
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fd-foreground">
                    Build your first contract-first Rust API.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                    Install the CLI or add the veyrheim crate to an existing Cargo workspace.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/docs/installation"
                    className="inline-flex h-11 items-center justify-center rounded-[4px] bg-[var(--vh-cta-bg)] px-5 text-sm font-semibold text-[var(--vh-cta-ink)] transition-colors hover:bg-[var(--vh-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
                  >
                    Install Veyrheim
                  </Link>
                  <Link
                    href="/docs/quickstart"
                    className="inline-flex h-11 items-center justify-center rounded-[4px] border border-fd-border bg-fd-card px-5 text-sm font-medium text-fd-foreground transition-colors hover:border-[var(--vh-bronze-500)] hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
                  >
                    Run the quickstart
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
