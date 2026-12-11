---
tracker_id: ""
type: initiative
title: "Exploración y configuración para clientes"
parent: "program-catalogo-perfumeria"
covers: ["R1"]
okrs: []
sources:
  - "_bmad-output/program-catalogo-perfumeria/program-catalogo-perfumeria.md"
  - "https://practicas-agiles.atlassian.net/browse/EZM-5"
  - "https://practicas-agiles.atlassian.net/browse/EZM-6"
  - "https://practicas-agiles.atlassian.net/browse/EZM-10"
  - "https://practicas-agiles.atlassian.net/browse/EZM-11"
  - "https://practicas-agiles.atlassian.net/browse/EZM-12"
  - "https://practicas-agiles.atlassian.net/browse/EZM-13"
  - "https://practicas-agiles.atlassian.net/browse/EZM-14"
  - "https://practicas-agiles.atlassian.net/browse/EZM-15"
companions: []
after: []
risk: medium
---

# Exploración y configuración para clientes

## Description

Esta iniciativa entrega el recorrido del cliente desde la exploración de productos hasta la selección de una presentación y la consulta de su precio.

## Outcome

El cliente identifica productos y opciones disponibles, configura una combinación válida y conoce su precio antes de continuar.

## OKRs

No hay OKRs explícitos en las historias Jira de esta iniciativa.

## Capabilities

| ID | Capability / Workstream | Owning Children | OKRs Moved |
| --- | --- | --- | --- |
| E01 | Consulta y exploración del catálogo | EZM-10, EZM-11, EZM-12, EZM-13 | |
| E02 | Configuración y selección de productos | EZM-14, EZM-15 | |

## Invariants

- **INV-1 — Opciones disponibles:** El catálogo público shall not offer inactive, unavailable, or incompatible options for selection.
- **INV-2 — Selecciones válidas:** The configurator shall retain valid selections during the session until the customer changes them or completes the order.

## Done when

- The acceptance criteria for EZM-10, EZM-11, EZM-12, EZM-13, EZM-14, and EZM-15 pass in the customer flow.
- The 95th-percentile thresholds in EZM-10 and EZM-15 pass under normal operating conditions.

## Boundaries

- Non-goal: EZM-16, checkout, payment, and shipping.
- Non-goal: final brand image and identity assets; the frontend stays generic until those assets arrive.
- Touch point: product types and fragrance categories — consumed as catalog/configuration data; owner: initiative-administracion-catalogo.

## References

- parent — _bmad-output/program-catalogo-perfumeria/program-catalogo-perfumeria.md, Capabilities R1
- jira epic — [EZM-5](https://practicas-agiles.atlassian.net/browse/EZM-5)
- jira epic — [EZM-6](https://practicas-agiles.atlassian.net/browse/EZM-6)
- jira stories — [EZM-10](https://practicas-agiles.atlassian.net/browse/EZM-10), [EZM-11](https://practicas-agiles.atlassian.net/browse/EZM-11), [EZM-12](https://practicas-agiles.atlassian.net/browse/EZM-12), [EZM-13](https://practicas-agiles.atlassian.net/browse/EZM-13), [EZM-14](https://practicas-agiles.atlassian.net/browse/EZM-14), [EZM-15](https://practicas-agiles.atlassian.net/browse/EZM-15)

## Notes

- Decision: 2026-12-10 — Preserve the requested order; begin with EZM-10, then EZM-12, EZM-13, EZM-14, and EZM-15.
- Decision: 2026-12-10 — Supersedes the earlier selection: include EZM-11 as a product-type factor for catalog options and price range; EZM-16 remains deferred.
- Decision: 2026-12-10 — Build order is EZM-10, EZM-11, EZM-12, EZM-13, EZM-14, then EZM-15; the price range uses factors from EZM-11 through EZM-14 and EZM-15 calculates the final price.