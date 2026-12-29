# Podcaster App

A Turborepo monorepo for a podcasting platform, with Next.js web/docs apps, shared UI and config packages, and an Express + Mongoose `core-server` service.

## Workspace Structure

- `apps/web` — Next.js web application
- `apps/docs` — Next.js documentation app
- `apps/core-server` — Express + TypeScript + Mongoose API server
- `packages/ui` — shared React UI components
- `packages/eslint-config`, `packages/typescript-config` — shared tooling configs

## Getting Started

```bash
npm install
npm run dev      # run all apps via Turborepo
npm run build
npm run lint
```

Requires Node.js >= 18 and npm 10.
