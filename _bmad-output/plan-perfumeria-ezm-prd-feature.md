---
title: 'Implement a Perfumeria EZM PRD Feature'
type: feature
ticket: ''
created: '2026-12-10'
status: in-progress
baseline_revision: 'b1d090e1a2948a1ee66f03fdcea5b06d7bdfae4938d0690c4fec7075e2b0471b'
route: full
route_source: auto
risk: medium
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The Perfumeria EZM repository has a NestJS API, Next.js frontend, and PostgreSQL development service, but no product feature or acceptance criteria have been identified for this build. Jira searches for the project name and perfume/inventory terms returned no matching issues, and there is no local PRD.

**Approach:** Use one user-designated Jira issue or PRD as the source of truth, then implement its single user-facing goal in the existing application and verify it against explicit acceptance criteria.

**Success signal:** A named PRD requirement is implemented in the application and verified against its acceptance criteria.

## Boundaries & Constraints

**Always:** Preserve the existing working-tree changes and the NestJS, Next.js, PostgreSQL, and Docker foundation. Use only behavior supported by the selected PRD.

**Never:** Invent product flows, data rules, pricing, authentication, or schema requirements. Do not replace the existing foundation or make unrelated cleanup changes.

</frozen-after-approval>

## Code Map

- `Backend/src/main.ts` -- NestJS bootstrap, listens on the configured port at `0.0.0.0`.
- `Backend/src/app.module.ts` -- currently exposes only `GET /`, returning `{ status: 'ok' }`.
- `Backend/package.json` -- build and start scripts; no test script or persistence dependency is defined.
- `Frontend/app/page.tsx` -- static placeholder page; no product behavior is implemented.
- `Frontend/app/layout.tsx` -- root Next.js layout and Spanish-language metadata.
- `docker-compose.yml` -- runs PostgreSQL 16, API, and frontend; passes `DATABASE_URL` to the API but does not connect the app to the database.
- `README.md` -- describes the local Docker development setup and notes that persistence still needs a driver or ORM.

## Tasks & Acceptance

**Execution:**
- [ ] Identify the authoritative PRD requirement and record its observable behavior, constraints, and acceptance criteria before implementation.
- [ ] Map the confirmed requirement to the smallest necessary frontend, API, and persistence changes; add focused verification for the behavior.
- [ ] Implement the scoped behavior and run the selected verification commands.

**Acceptance Criteria:**
- When a PRD requirement is selected, the plan shall state its observable outcomes and affected application layers before code changes begin.
- When implementation is complete, the applicable acceptance checks shall pass without changing unrelated foundation files.

## Open Questions

1. Which single PRD requirement should this build implement? Jira MCP searches for `Perfumeria EZM` and Spanish perfume/inventory terms found no matching issue. Options: provide a Jira issue key or URL for me to retrieve; provide the relevant project key or exact issue title so I can search again; or provide a local/Confluence PRD link or describe the first feature here. The selected source will define the feature scope; without it, product behavior and implementation acceptance criteria cannot be determined.

## Implementation Notes

## Design Notes

The requested feature may cross the frontend, API, and database, so the `full` route is selected conservatively. The lack of a PRD prevents a reliable line-count estimate. No ORM, schema, or product flow is selected in advance; the existing application contains no persistence pattern to extend.

## Verification

**Commands:**
- `docker compose config --quiet` -- expected: the local service configuration remains valid.
- `docker compose build` -- expected: backend and frontend images build after implementation.

**Manual checks:**
- Verify each confirmed acceptance criterion through the relevant user-facing flow and API/database behavior.