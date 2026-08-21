# Architecture

Next.js App Router with TypeScript and Tailwind CSS. Server Components are the default; Client Components are limited to interactive boundaries such as mobile navigation and modal.

- `src/app`: routes, metadata, and route states
- `src/components/ui`: reusable interface primitives
- `src/components/layout`: global layout primitives
- `src/config`: public configuration and navigation
- `src/data`: future editable business content
- `src/features`: future module-specific logic
- `src/lib`: shared helpers
- `public/images`: content assets grouped by use

Business data stays separate from visual components for later CMS migration.
