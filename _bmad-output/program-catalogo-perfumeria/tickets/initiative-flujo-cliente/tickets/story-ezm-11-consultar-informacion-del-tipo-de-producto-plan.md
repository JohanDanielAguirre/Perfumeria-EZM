---
title: "EZM-11: Consultar información del tipo de producto"
type: feature
ticket: "6"
created: "2026-12-10"
status: built
baseline_revision: "2c675fd16fa451902a67ffaec8b920a1fe5b16bc1a42ee8b35b8f52944130d62"
route: full
route_source: pinned
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 1
context:
  - "Frontend/app/page.tsx"
  - "Frontend/app/page.test.tsx"
  - "Frontend/app/globals.css"
  - "Backend/src/catalog/catalog.service.ts"
  - "Backend/src/catalog/catalog.types.ts"
  - "Backend/src/catalog/schema.sql"
  - "Backend/src/catalog/fixtures.sql"
  - "Docs/Identity.md"
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Traces:** E01, INV-1

**Problem:** The current catalog applies a type filter immediately and does not give the customer a distinct step to inspect the selected type before continuing. This is especially important because later options depend on the selected product type.

**Approach:** Keep the general catalog as the entry point. When the customer selects a product type, show a dedicated in-page type information view with its image and description before continuing; then apply the selected type to the existing catalog. Keep compatible fragrance browsing in EZM-12.

## Boundaries & Constraints

**Always:** INV-1 — Never expose unpublished types or products. Missing image/description must not disable type navigation. Keep the general catalog usable if type metadata cannot be loaded. Preserve the Essenza mía colors and typography from `Docs/Identity.md`, with readable fallbacks.

**Never:** Implement fragrance details EZM-12, package/size details EZM-13, configuration EZM-14, final pricing EZM-15, or administration EZM-27. Do not invent real product imagery or claim missing type metadata exists.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| E01 | Abrir catálogo general | Productos publicados y tipos publicados | Mostrar el catálogo general y permitir elegir un tipo | Si los tipos no cargan, mantener visible el catálogo general |
| E01 | Elegir tipo de producto | Perfume, splash, loción o crema corporal | Abrir una vista de información del tipo con su nombre, imagen y descripción antes de continuar | Mantener una acción accesible para volver al catálogo general |
| E01 | Metadatos ausentes | Tipo publicado sin imagen o descripción | Mostrar fallback estable y conservar nombre/elección | No deshabilitar ni ocultar la opción |
| INV-1 | Tipo no publicado | Tipo con `is_published = false` | Omitirlo del API y la interfaz | Mantener visibles los demás tipos |
| E01 | Continuar desde tipo | Tipo elegido y detalles consultados | Volver al catálogo con los productos filtrados por el tipo elegido | Permitir regresar a Todos los tipos |
| E01 | Elegir tipo con teclado | Foco en una opción; activar con Enter o Space | Abrir los detalles del tipo con foco visible y controles operables por teclado | Permitir volver al catálogo general |
</frozen-after-approval>

## Code Map

- `Backend/src/catalog/schema.sql`, `Backend/src/catalog/fixtures.sql` — EZM-10 stores product types as strings; add a small published-type metadata table and synthetic records without altering real catalog data.
- `Backend/src/catalog/catalog.service.ts`, `Backend/src/catalog/catalog.types.ts` — `findTypes()` currently returns strings; change its contract to published type records and keep the query parameterized/data-driven.
- `Backend/src/catalog/catalog.controller.ts` — `GET /catalog/types` already serves the type selector; preserve its route.
- `Backend/src/catalog/catalog.service.spec.ts` — Jest tests cover product filtering/public variant prices; extend coverage for type publication and optional metadata.
- `Frontend/app/page.tsx`, `Frontend/app/page.test.tsx`, `Frontend/app/globals.css` — Existing catalog selector and product grid; add an explicit type-information state between type selection and the filtered catalog.
- `.gitignore` — The Frontend dependency ignore pattern currently uses a backslash; use Git's path separator so installed frontend dependencies remain ignored.
- `Docs/Identity.md` — Source for cream, linen, burgundy, sage, terracotta, plum, League Spartan, and Poppins; the document is truncated and provides no logo/font/image assets.

## Tasks & Acceptance

**Execution:**
- [x] `Backend/src/catalog/schema.sql`, `Backend/src/catalog/fixtures.sql` — Add published product-type metadata with nullable image/description and synthetic test records for perfume, splash, lotion, and body cream.
- [x] `Backend/src/catalog/catalog.types.ts`, `Backend/src/catalog/catalog.service.ts`, `Backend/src/catalog/catalog.service.spec.ts` — Return published type records, retain types with missing metadata, exclude unpublished types, and test the returned contract.
- [x] `Frontend/app/page.tsx`, `Frontend/app/page.test.tsx`, `Frontend/app/globals.css` — Add the catalog-to-type-information-to-filtered-catalog sequence, with accessible back/continue controls and metadata fallbacks.
- [x] `Frontend/app/page.tsx`, `Frontend/app/page.test.tsx` — Keep general products visible when the type metadata request fails; do not couple primary catalog availability to the metadata request.
- [x] `.gitignore` — Correct the Frontend dependency ignore pattern's path separator.
- [x] `README.md` — Document the type metadata fields and safe local fixture initialization without deleting existing volumes.

**Acceptance Criteria:**
- E01: When a customer selects a product type from the general catalog, the system shall show that type's name and available image and description in a distinct information view before continuing.
- E01: When a published type lacks an image or description, the interface shall render a stable fallback and keep that type selectable.
- INV-1: When a type is unpublished, the public API and interface shall omit it.
- E01: When a customer continues from type information, the system shall show the general catalog filtered to the selected type and provide a way to return to all types.
- E01: When the type metadata request fails, the system shall keep the general product catalog visible and allow retrying type navigation.
- E01: When a customer activates a type choice by keyboard, the interface shall show visible focus and provide keyboard-accessible navigation through type information and back to the catalog.
- E01: When type images are displayed, the interface shall preserve their aspect ratio and avoid blocking access to type information while they load.

## Implementation Notes

Added optional published type metadata with synthetic fixtures, exposed it through the existing catalog API, and rendered accessible type choices with metadata fallbacks. Quick review found and fixed product results exposing types marked unpublished; regression coverage now asserts the published-type join. Backend/frontend tests, builds, Compose validation, and image builds pass.

Quick review found that `findProducts()` could return products whose type metadata was unpublished. The public product query now joins published type metadata; regression coverage asserts the join and publication predicate.

After the review, the user clarified that selecting a type must open its information view before continuing to a type-filtered catalog. The revised implementation must also separate primary catalog availability from type metadata failures.

Quick review found that product rows could expose a type marked unpublished. The public product query now joins published type metadata; regression coverage asserts the join and publication predicate.

Implemented the in-page type information view with keyboard-accessible back/continue actions, return-focus handling, and independent product/type requests so metadata failures do not hide the general catalog. Added a retry state for failed type metadata, corrected the Git ignore separator, and expanded frontend tests with real Enter-key activation and selected-type missing-metadata fallbacks using `@testing-library/user-event`. Backend/frontend tests and builds, Compose validation, image builds, and mobile interaction checks passed.

Follow-up quick-review fixes preserve existing type metadata/publication state on fixture reruns and apply the identity guide's Horizon-first display stack to the main title. The updated frontend was verified at `http://localhost:3000`: Enter opens type information, Continue filters the catalog, and the 375px viewport has no horizontal overflow.

## Plan Change Log

- 2026-12-10 — User clarified that EZM-11 must move from the general catalog to selected product-type information before continuing. Replace immediate filtering on type selection with an explicit information state; preserve accessible fallbacks and defer compatible fragrance browsing to EZM-12.

## Review Triage Log

- **medium / patch** — Quick reviewer found that `findProducts()` could return products whose type metadata was unpublished. Verified against the free-text product type column and query joins; added a published-type join and a regression assertion, preserving the existing response.
- Quick review pass after the user clarification: 1 medium, 1 low, 1 false.
- **false / reject** — The reviewer saw mojibake in the staged patch, but the source files contain correctly encoded Spanish text; PowerShell's text pipeline corrupted the temporary diff artifact. Regenerate the next review patch without text transcoding.
- **low / patch** — `.gitignore` uses a backslash in the Frontend dependency pattern, so Git does not reliably ignore `Frontend/node_modules`; the revised plan includes the direct path-separator correction.
- **medium / patch** — `Promise.all` made type metadata failure reject the product request path and render the whole-page error, hiding the general catalog. The implementation separates product and type requests, displays a recoverable type-only failure, and regression coverage verifies the products stay visible and type loading can be retried.
- Quick review follow-up: 1 medium, 2 low, 0 false.
- **medium / patch** — Re-running type fixtures could replace existing images/descriptions and republish a deliberately unpublished type. The type insert now uses `ON CONFLICT (name) DO NOTHING`, preserving existing metadata and publication state; README guidance now states this behavior.
- **low / patch** — The main impact title used League Spartan despite the identity guide reserving Horizon for display titles. It now uses a Horizon-first stack with local serif fallbacks; live computed CSS confirms the updated stack is served.

## Design Notes

Keep the existing public catalog route and API model. Represent the requested navigation as in-page state; do not add a new route or implement EZM-12 fragrance selection. Type information remains optional, with stable fallbacks; use the existing identity palette and fonts, and do not invent product photography.

## Verification

**Commands:**
- `npm --prefix Backend test -- --runInBand` — published/unpublished and missing-metadata type tests pass.
- `npm --prefix Backend run build` — NestJS compiles.
- `npm --prefix Frontend test -- --runInBand` — metadata fallback, filtering, and keyboard interaction tests pass.
- `npm --prefix Frontend run build` — Next.js compiles.
- `docker compose config --quiet` — Compose config is valid.
- `docker compose build` — frontend and backend images build.

**Manual checks:**
- Open the general catalog, select perfume, splash, lotion, and body cream; verify each opens type information before continuing to the matching catalog.
- Confirm type metadata failure does not hide general products, and verify missing metadata still has stable fallbacks.
- Activate choices and back/continue controls with keyboard and mouse; verify visible focus and return-to-all behavior.
- Check the type cards and product grid at mobile and desktop widths with no horizontal scrolling.