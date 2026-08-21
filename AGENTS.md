# AI Agent Instructions

Before changing this repository, read `docs/PROJECT_OVERVIEW.md`, `docs/REQUIREMENTS.md`, `docs/MODULES.md`, and the relevant module documentation.

## Non-negotiable rules

1. Never invent business information, client names, testimonials, project outcomes, statistics, names, biographies, or credentials.
2. Never generate missing photographs. Use the documented image placeholder pattern.
3. Work in module order and only on the active module. Do not rewrite working modules unnecessarily.
4. Preserve accessibility, responsive behaviour, semantic structure, SEO, and TypeScript safety.
5. Run lint, type checking, and production build checks after significant changes.
6. Record major decisions and update the changelog when a module changes.
7. Never expose secrets. External credentials, identifiers, and contact values belong in environment variables.
8. Prefer reusable components and structured data. Avoid unnecessary dependencies.
9. Document missing content as a TODO; never fabricate it.
10. Keep Version 1 lean: no database, CRM, checkout, or production AI backend unless explicitly requested.

## Module lifecycle

PLAN → BUILD → TEST → REVIEW → DOCUMENT → COMPLETE → NEXT MODULE

Do not begin the next major module until the current module is tested and documented.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
