---
title: "EZM-12: Consultar información de una fragancia"
type: feature
ticket: "2"
created: "2026-12-10"
status: built
baseline_revision: "2c675fd16fa451902a67ffaec8b920a1fe5b16bc1a42ee8b35b8f52944130d62"
route: full
route_source: pinned
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - "Backend/src/catalog/schema.sql"
  - "Backend/src/catalog/fixtures.sql"
  - "Backend/src/catalog/catalog.types.ts"
  - "Backend/src/catalog/catalog.service.ts"
  - "Backend/src/catalog/catalog.controller.ts"
  - "Backend/src/catalog/catalog.service.spec.ts"
  - "Frontend/app/page.tsx"
  - "Frontend/app/page.test.tsx"
  - "Docs/Identity.md"
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Traces:** E01, INV-1

**Problem:** After a customer chooses a product type, the catalog shows matching product cards but does not provide a way to inspect a compatible fragrance's details or show its classification and olfactory information. Fragrance metadata is not represented in the public catalog contract, so the UI cannot safely show optional image, notes, author, or origin fields.

**Approach:** Extend the existing catalog records with optional fragrance metadata and expose it alongside each compatible published product. Add an in-page fragrance detail state activated by the customer's product card, preserving keyboard navigation and stable fallbacks for absent metadata without exposing unpublished, unavailable, or incompatible records.

## Boundaries & Constraints

**Always:** INV-1 - Never expose inactive, unavailable, unpublished, or incompatible fragrances. Missing optional fragrance metadata shall not hide or disable a published fragrance. Classification, notes, author, and origin shall be public metadata only; never expose internal database ids or technical fields.

**Never:** Implement package or size selection EZM-13, configurator choices EZM-14, final price calculation EZM-15, checkout EZM-16, or administration screens. Do not invent real fragrance imagery, authors, origins, classifications, or olfactory notes. Do not add a separate route or change the Essenza mía visual identity.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
| --- | --- | --- | --- | --- |
| E01 | Customer has selected a product type | Published compatible products | The catalog shows only fragrances whose product type matches the selection | Keep general catalog behavior when no compatible product exists |
| E01 | Customer opens a fragrance card | Published compatible fragrance with complete public metadata | Show image, name, classification, olfactory notes, author, and origin | Keep all available fields readable and no technical values visible |
| E01 | Fragrance has missing metadata | Nullable image or public text fields | Show stable fallback text/images and keep the fragrance openable | Do not render null, undefined, or placeholder technical values |
| INV-1 | Incompatible or inactive fragrance | Product type mismatch or unpublished/unavailable record | Omit it from API and card list | Never allow detail navigation to it from the public UI |
| E01 | Customer opens fragrance by keyboard | Focused product card; Enter or Space | Open fragrance detail with visible focus and accessible controls | Provide keyboard-operable return and preserve focus on close |
| E01 | Fragrance image fails to load | Broken or unavailable image URL | Keep text details visible with the existing artwork fallback | Do not block detail navigation |

</frozen-after-approval>

## Code Map

- `Backend/src/catalog/schema.sql` - Add optional public fragrance metadata columns to `catalog_products` and preserve existing idempotent table initialization.
- `Backend/src/catalog/fixtures.sql` - Add synthetic nullable metadata for demo fragrances, and keep unpublished/incompatible fixture coverage distinct.
- `Backend/src/catalog/catalog.types.ts` - Extend the public product/detail contracts with only customer-facing optional fields.
- `Backend/src/catalog/catalog.service.ts` - Include metadata in public queries and retain publication, availability, and product-type compatibility predicates.
- `Backend/src/catalog/catalog.controller.ts` - Preserve the public products route and keep the existing optional type query contract.
- `Backend/src/catalog/catalog.service.spec.ts` - Verify public metadata shape and exclude unpublished, unavailable, incompatible, or variant-less records.
- `Frontend/app/page.tsx` - Reuse the existing in-page state pattern to open fragrance details from compatible cards and restore focus on close.
- `Frontend/app/page.test.tsx` - Cover complete and partial metadata, keyboard opening/return, missing images, and incompatible filtering.
- `Frontend/app/globals.css` - Style the detail view consistently with the existing catalog and identity palette.
- `Docs/Identity.md` - Reuse the established cream, linen, burgundy, sage, terracotta, and plum presentation language.

## Tasks & Acceptance

**Execution:**
- [x] `Backend/src/catalog/schema.sql`, `Backend/src/catalog/fixtures.sql`, `Backend/src/catalog/catalog.types.ts` - Add nullable public classification, olfactory notes, author, and origin fields plus synthetic fixture values/fallback cases -- this represents the data EZM-12 can inspect without inventing real brand content.
- [x] `Backend/src/catalog/catalog.service.ts`, `Backend/src/catalog/catalog.controller.ts`, `Backend/src/catalog/catalog.service.spec.ts` - Return compatible public fragrance metadata while enforcing publication, availability, type, and published-variant predicates -- this keeps the public API aligned with INV-1.
- [x] `Frontend/app/page.tsx`, `Frontend/app/page.test.tsx`, `Frontend/app/globals.css` - Add accessible product-card activation and an in-page fragrance information view with complete/partial metadata fallbacks and return-focus behavior -- this completes the customer-facing journey.

**Acceptance Criteria:**
- E01: WHEN a customer selects a product type, the system shall show only published, available fragrances compatible with that type.
- E01: WHEN a compatible fragrance with available metadata is opened, the system shall show its name, image, classification, olfactory notes, author, and origin without technical fields.
- E01: WHEN a compatible fragrance has missing optional metadata, the interface shall show stable fallback text or artwork and keep the fragrance openable.
- INV-1: WHEN a fragrance is unpublished, unavailable, or incompatible with the selected type, the API and interface shall omit it and prevent public detail navigation.
- E01: WHEN a customer activates a fragrance card with Enter or Space, the detail view shall receive visible focus and provide keyboard-operable return to the catalog.
- E01: WHEN a fragrance image fails to load, the remaining fragrance details shall remain visible and usable.

## Implementation Notes

Added optional fragrance metadata and accessible in-page fragrance details. The quick review removed database `id` from the public product contract and added client-side filtering as an API-payload guard.

## Plan Change Log


## Review Triage Log

- **patch** - Public product contract exposed `id`; removed it from the backend contract/mapping and switched React keying to customer-facing fields.
- **patch** - Selected-type UI relied only on API filtering; added a client-side compatibility guard and a regression test for mixed payload rows.
- **defer** - EZM-11 VS Code task entries remain in the submitted worktree diff; they are pre-existing EZM-11 workflow support and are not caused by EZM-12 fragrance work.

## Design Notes

Reuse the existing public catalog query and in-page information-state pattern. The product type remains the compatibility dimension; add fragrance metadata only when the existing `catalog_products` row can own it. Keep public contracts customer-facing and avoid separate fragrance records or routes unless implementation investigation proves the existing row cannot carry them.

## Verification

**Commands:**
- `npm --prefix Backend test -- --runInBand` -- expected: catalog product queries cover compatibility, publication, availability, and optional fragrance metadata.
- `npm --prefix Backend run build` -- expected: NestJS catalog types and API compile.
- `npm --prefix Frontend test -- --runInBand` -- expected: complete/partial detail metadata, keyboard navigation, and missing-image fallbacks pass.
- `npm --prefix Frontend run build` -- expected: Next.js application compiles.
- `docker compose config --quiet` -- expected: Compose configuration remains valid.
- `docker compose build` -- expected: frontend and backend images build successfully.

**Manual checks:**
- Choose each published product type and confirm the fragrance grid contains only compatible records.
- Open a complete fragrance record and a partial record; confirm only customer-facing fields are shown.
- Verify unpublished, unavailable, and incompatible records never appear in cards or details.
- Activate cards and return controls with keyboard and mouse at desktop and 375px viewport widths.
