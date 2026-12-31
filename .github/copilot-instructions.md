# Copilot Instructions

Follow `AGENTS.md`.

Use the project-specific agents in `.github/agents/`:

- `requirements` for scope, stories, validation rules, and acceptance criteria
- `design` for UX/UI and responsive interaction design
- `frontend` for React, TypeScript, forms, navigation, and CSS
- `backend` for server-side logic and secure configuration
- `api` for endpoint contracts, schemas, statuses, and examples

Keep responsibilities separate: requirements and design before implementation;
frontend and backend changes must use the API contract agreed for the feature.

When changing the ride-matching flow, update the client page and
`app/api/matches/route.ts` together. Keep the OpenAI key server-side and retain
the no-key demo fallback. Prefer small, typed, accessible changes.
