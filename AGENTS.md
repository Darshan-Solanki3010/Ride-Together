# Ride Together Agent Guide

## Purpose

Build and maintain a responsive AI-assisted ride-matching demo.

## Stack

- Next.js App Router
- React and TypeScript
- Server-side API route for matching
- CSS without a UI framework

## Working rules

- Keep API keys server-side only.
- Preserve responsive behavior at mobile and desktop widths.
- Use accessible labels, semantic HTML, keyboard-visible controls, and `aria-live`
  for async results.
- Validate user input in both the browser and API route.
- Keep the demo usable when `OPENAI_API_KEY` is absent.
- Do not commit `.env` files or secrets.
- Run `npm run lint` and `npm run build` before committing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
