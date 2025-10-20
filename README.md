# AG Grid Large Dataset Playground

Simple Vite + React starter that focuses on showcasing the AG Grid Community edition rendering a virtualized table with up to 200,000 rows. Useful for quick performance tests or verifying styling tweaks before integrating into a larger codebase.

## Getting started

```bash
pnpm install # or npm install / yarn install
pnpm start   # launches Vite dev server on http://localhost:5173
```

Switch the dataset size via the dropdown above the grid to jump between 2k, 20k and 200k rows. The data is procedurally generated so you can reset or tweak without external fixtures.

## Available scripts

- `pnpm start` &mdash; run Vite in development mode with hot reload.
- `pnpm build` &mdash; type-check and build a production bundle.
- `pnpm serve` &mdash; preview the production build locally.
- `pnpm lint` &mdash; run ESLint with auto-fix on `.ts`/`.tsx` files.
- `pnpm format` &mdash; format source files using Prettier.

Feel free to extend the dataset generator, column definitions, or integrate TanStack Query / Ant Design components that are already listed in `package.json`.
