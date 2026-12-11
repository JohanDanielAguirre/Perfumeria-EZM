---
tracker_id: ""
type: initiative
title: "Administración de tipos y categorías"
parent: "program-catalogo-perfumeria"
covers: ["R2"]
okrs: []
sources:
  - "_bmad-output/program-catalogo-perfumeria/program-catalogo-perfumeria.md"
  - "https://practicas-agiles.atlassian.net/browse/EZM-9"
  - "https://practicas-agiles.atlassian.net/browse/EZM-27"
companions: []
after: []
risk: medium
---

# Administración de tipos y categorías

## Description

Esta iniciativa permite al administrador mantener tipos de producto y categorías de fragancia sin requerir cambios de código para cada nueva opción.

## Outcome

El administrador crea y publica tipos y categorías utilizables por el catálogo, y puede desactivar opciones referenciadas sin invalidar productos o pedidos.

## OKRs

No hay OKRs explícitos en las historias Jira de esta iniciativa.

## Capabilities

| ID | Capability / Workstream | Owning Children | OKRs Moved |
| --- | --- | --- | --- |
| E05 | Administración del catálogo | EZM-27 | |

## Invariants

- **INV-1 — Referencias válidas:** IF a catalog type or category has product or order references, THEN the system shall deactivate it instead of deleting it.
- **INV-2 — Configuración de datos:** The catalog shall make a newly configured and published option available without application code changes.

## Done when

- The acceptance criteria for EZM-27 pass, including create/edit, publication, product association, data-driven configuration, and safe deactivation.

## Boundaries

- Non-goal: customer-facing catalog screens, product/price administration, and final brand identity assets.
- Touch point: published product types and fragrance categories — consumed by the customer-flow initiative; owner: initiative-flujo-cliente.

## References

- parent — _bmad-output/program-catalogo-perfumeria/program-catalogo-perfumeria.md, Capabilities R2
- jira epic — [EZM-9](https://practicas-agiles.atlassian.net/browse/EZM-9)
- jira story — [EZM-27](https://practicas-agiles.atlassian.net/browse/EZM-27)

## Notes

- Decision: 2026-12-10 — Keep EZM-27 separate from the customer-facing stories because its actor is the administrator.