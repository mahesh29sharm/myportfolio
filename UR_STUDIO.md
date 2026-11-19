# UR Studio application

UR Studio is a separate Next.js application built alongside the existing personal portfolio.

## Local preview

- Personal portfolio: `npm run dev:personal` → `http://localhost:3000`
- UR Studio: `npm run dev:studio -- -p 3001` → `http://localhost:3001`

Run the applications in separate terminal windows when previewing both at once.

## Production checks

- Personal portfolio: `npm run build:personal`
- UR Studio: `npm run build:studio`
- Shared interaction tests: `npm test`
- UR Studio TypeScript: `npm run typecheck:studio`

## Architecture

- The repository root remains the personal portfolio application, preserving its existing build and deployment path.
- `apps/ur-studio` is the independently buildable UR Studio application.
- `packages/creative-ui` contains shared motion components used by both sites.
- `packages/creative-archive` maps original artwork into curated, typed collections.
- Original artwork remains in the existing root asset folders. UR Studio uses static imports, so no source assets are duplicated or modified.

For independent UR Studio deployment, use `apps/ur-studio` as the application directory while retaining the repository root as the monorepo root so shared packages and artwork remain available.
