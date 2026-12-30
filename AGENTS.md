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
