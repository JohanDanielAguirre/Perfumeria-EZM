---
tracker_id: ""
type: program
title: "Catálogo y experiencia de compra de Perfumería EZM"
parent: ""
covers: []
okrs: []
sources:
  - "https://practicas-agiles.atlassian.net/browse/EZM-5"
  - "https://practicas-agiles.atlassian.net/browse/EZM-6"
  - "https://practicas-agiles.atlassian.net/browse/EZM-9"
  - "https://practicas-agiles.atlassian.net/browse/EZM-10"
  - "https://practicas-agiles.atlassian.net/browse/EZM-11"
  - "https://practicas-agiles.atlassian.net/browse/EZM-12"
  - "https://practicas-agiles.atlassian.net/browse/EZM-13"
  - "https://practicas-agiles.atlassian.net/browse/EZM-14"
  - "https://practicas-agiles.atlassian.net/browse/EZM-15"
  - "https://practicas-agiles.atlassian.net/browse/EZM-27"
companions: []
after: []
risk: medium
---

# Catálogo y experiencia de compra de Perfumería EZM

## Description

Este programa organiza el flujo del cliente para explorar productos, configurar una presentación y consultar su precio, junto con la administración de tipos y categorías que alimentan el catálogo.

## Outcome

Los clientes pueden explorar el catálogo, configurar productos disponibles y conocer su precio, mientras los administradores mantienen las opciones de catálogo requeridas.

## OKRs

No se definieron OKRs de programa en las historias Jira; se conservan sus umbrales de aceptación como criterios verificables de cada ticket.

## Capabilities

| ID | Capability / Workstream | Owning Children | OKRs Moved |
| --- | --- | --- | --- |
| R1 | Flujo cliente: explorar catálogo, consultar opciones, configurar productos y conocer precios | initiative-flujo-cliente | |
| R2 | Administración de tipos y categorías del catálogo | initiative-administracion-catalogo | |

## Invariants

- **INV-1 — Disponibilidad pública:** El catálogo público shall not offer products marked inactive or unavailable for selection.
- **INV-2 — Referencias de catálogo:** IF a catalog type or category has product or order references, THEN the system shall deactivate it instead of deleting it.

## Done when

- All acceptance criteria for EZM-10, EZM-11, EZM-12, EZM-13, EZM-14, EZM-15, and EZM-27 pass.
- The catalog performance checks in EZM-10 and the price recalculation check in EZM-15 meet their stated 95th-percentile thresholds.
- The customer interface remains generic until the brand image and identity assets are supplied.

## Boundaries

- Non-goal: EZM-11 and EZM-16 are deferred, as are checkout, payment, and shipping.
- Non-goal: final brand identity, logo, and image assets are deferred.
- Touch point: catalog types and categories — customer catalog options consume these values; owner: initiative-administracion-catalogo.

## References

- jira epics — [EZM-5](https://practicas-agiles.atlassian.net/browse/EZM-5), [EZM-6](https://practicas-agiles.atlassian.net/browse/EZM-6), [EZM-9](https://practicas-agiles.atlassian.net/browse/EZM-9)
- jira stories — [EZM-10](https://practicas-agiles.atlassian.net/browse/EZM-10), [EZM-12](https://practicas-agiles.atlassian.net/browse/EZM-12), [EZM-13](https://practicas-agiles.atlassian.net/browse/EZM-13), [EZM-14](https://practicas-agiles.atlassian.net/browse/EZM-14), [EZM-15](https://practicas-agiles.atlassian.net/browse/EZM-15), [EZM-27](https://practicas-agiles.atlassian.net/browse/EZM-27)

## Notes

- Decision: 2026-12-10 — Work only EZM-10, EZM-12, EZM-13, EZM-14, EZM-15, and EZM-27; defer EZM-11 and EZM-16.
- Decision: 2026-12-10 — Keep the frontend generic and defer brand identity assets until the image is supplied.
- Decision: 2026-12-10 — Supersedes the earlier ticket selection: include EZM-11 because its product-type data contributes to the catalog price range; continue to defer EZM-16. Hide unavailable products and derive catalog price ranges from factors in EZM-11 through EZM-14; EZM-15 calculates final price.
- Assumption: No Jira dependency links were defined between the two initiatives; EZM-27 is planned independently from the customer flow.