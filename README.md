<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Veyrheim/brand/main/svg/veyrheim-logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Veyrheim/brand/main/svg/veyrheim-logo-light.svg" />
    <img alt="Veyrheim" src="https://raw.githubusercontent.com/Veyrheim/brand/main/svg/veyrheim-logo-light.svg" width="272" />
  </picture>
</p>

# Veyrheim documentation site

Source for [veyrheim.dev](https://veyrheim.dev), built with [Fumadocs](https://fumadocs.dev) on Next.js 16 with static export, static Orama search, pre-rendered Open Graph images, and `llms.txt`.

## Local development

Requires Node.js 22 or newer and pnpm 11.

```bash
pnpm install
pnpm dev              # Start local dev server at http://localhost:3000
pnpm run types:check  # Run Next.js typegen and TypeScript checks
pnpm run build        # Build the static export into out/
```

## Content layout

- `content/docs/index.mdx` and `content/docs/quickstart.mdx` cover getting started.
- `content/docs/core/` covers API resources, operations, and state providers and processors.
- `content/docs/data/` covers filters and sorting, pagination, relations and subresources, and validation.
- `content/docs/hypermedia/` covers JSON-LD, Hydra, OpenAPI 3.1, and interactive documentation UIs.
- `content/docs/production/` covers authentication and security, lifecycle hooks and extensibility, and HTTP caching.
- `content/docs/tooling/` covers `veyrheim::test`, `veyrheim-cli`, and HTTP benchmarks.
- `content/docs/architecture/` covers the workspace overview and the Architecture Decision Records index.

## Deployment

This site uses Next.js static export (`output: 'export'` in `next.config.mjs`) and deploys on Vercel from the `main` branch. Connect `Veyrheim/docs` to a Vercel project using the default Next.js preset and set `NEXT_PUBLIC_SITE_URL=https://veyrheim.dev`.

`public/install.sh` and `vercel.json` serve the CLI installer at `/install.sh` and `/install` as `text/plain; charset=utf-8`.

## Related repositories

- [Veyrheim/veyrheim](https://github.com/Veyrheim/veyrheim) holds the Rust Cargo workspace (`veyrheim`, `veyrheim-macros`, `veyrheim-cli`), `examples/korsholm-api`, and `docs/adr`.
- [Veyrheim/brand](https://github.com/Veyrheim/brand) holds the Bindrune Shield logos, PNG exports, and design tokens.

## License

Licensed under the [MIT License](./LICENSE.md).
