# Kohese portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, and Bun.

## Development

```bash
bun install
bun run dev
```

## Validation

```bash
bun run typecheck
bun run lint
bun run build
```

## Personalization

Edit [`portfolio.config.ts`](./portfolio.config.ts) for name, links, contact details, and site metadata. Project, experience, skills, education, and highlight content lives in [`src/data/`](./src/data).

Anime, music, and guestbook features are intentionally excluded.

## Deployment

The project is Vercel-ready. Import the GitHub repository into Vercel and enable automatic deployments from `main`. Every push to `main` triggers a production deployment; pull requests get preview deployments.
