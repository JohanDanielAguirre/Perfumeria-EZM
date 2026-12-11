---
title: "EZM-10: Consultar el catálogo de productos"
type: feature
ticket: "1"
created: "2026-12-10"
status: in-progress
baseline_revision: "2c675fd16fa451902a67ffaec8b920a1fe5b16bc1a42ee8b35b8f52944130d62"
route: full
route_source: auto
risk: medium
review: ""
review_source: ""
lenses_ran: []
review_loop_iteration: 0
context:
  - "Frontend/app/page.tsx"
  - "Frontend/app/layout.tsx"
  - "Docs/Identity.md"
  - "Backend/src/app.module.ts"
  - "Backend/src/main.ts"
  - "Backend/package.json"
  - "docker-compose.yml"
  - "README.md"
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Traces:** E01, INV-1

**Problem:** La aplicación solo muestra un placeholder y el backend no expone productos; el cliente no puede explorar el catálogo publicado ni su rango de precios.

**Approach:** Exponer productos publicados/disponibles desde PostgreSQL con filtro, imagen y rango agregado de precios almacenados para combinaciones publicadas y disponibles; EZM-15 conserva el precio final de la selección. Aplicar la identidad de Essenza mía de `Docs/Identity.md`.

## Boundaries & Constraints

**Always:** INV-1 — Omitir productos inactivos/no disponibles. Limitar datos a tarjeta y filtro; consumir opciones publicadas sin añadir administración. Aplicar colores y tipografías de `Docs/Identity.md`, con fallbacks cuando falten recursos.

**Never:** Implementar EZM-11 a EZM-15, EZM-16, EZM-27, carrito o checkout; inventar nombres, imágenes o precios reales. La identidad solicitada sustituye la nota anterior de interfaz genérica solo para este catálogo.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| E01 | Consultar catálogo | Solicitud sin filtro | Mostrar productos publicados y disponibles con nombre, imagen principal y rango de catálogo | Mostrar estado de error recuperable si la API falla |
| E01 | Filtrar por tipo | Tipo publicado o tipo sin productos | Mostrar solo productos del tipo elegido, o estado vacío | Mantener navegación y permitir limpiar el filtro |
| INV-1 | Producto no público | Producto inactivo o no disponible | Omitirlo de los resultados públicos | Mantener disponibles los demás productos |
| E01 | Imagen ausente | Producto publicado sin imagen válida | Mostrar un fallback visual que conserve proporción y contraste | No colapsar la tarjeta ni ocultar sus datos |
</frozen-after-approval>

## Code Map

- `Frontend/app/page.tsx`, `Frontend/app/layout.tsx` — Placeholder y metadata; implementar catálogo, estados, estilos y marca.
- `Docs/Identity.md` — Define seis colores, League Spartan y Poppins; termina a mitad de la escala y no incluye logo, fuentes ni fotografía.
- `Backend/src/app.module.ts`, `Backend/src/main.ts` — Nest solo expone `GET /`; agregar catálogo y CORS de desarrollo preservando salud.
- `Backend/package.json` — No hay driver PostgreSQL ni test runner; usar `pg`, SQL parametrizado y pruebas focalizadas.
- `docker-compose.yml`, `README.md` — PostgreSQL 16 entrega `DATABASE_URL`; documentar esquema y fixtures sintéticos sin borrar volúmenes.

## Tasks & Acceptance

**Execution:**
- [ ] `Backend/package.json`, `Backend/src/catalog/` — Añadir `pg`, esquema/fixtures mínimos y consultas parametrizadas para productos, tipos, publicación y disponibilidad; sin CRUD.
- [ ] `Backend/src/catalog/catalog.controller.ts`, `Backend/src/catalog/catalog.service.spec.ts`, `Backend/src/app.module.ts` — Crear `GET /catalog/products?type=...`, preservar `GET /` y probar inclusión, filtro e INV-1; configurar Jest, hoy ausente.
- [ ] `Backend/src/main.ts` — Permitir CORS solo desde el frontend configurado; preservar puertos Compose.
- [ ] `Frontend/app/page.tsx`, `Frontend/app/globals.css`, `Frontend/app/layout.tsx` — Construir catálogo responsive, estados, filtro accesible y tarjetas con tokens de marca y fallbacks, sin activos reales inventados.
- [ ] `README.md` — Documentar inicio, esquema y fixtures de demostración sin borrar volúmenes.
- [ ] Backend y frontend — Ejecutar pruebas, builds y checks responsive/performance de Verification.

**Acceptance Criteria:**
- E01: When a client requests the catalog, the API shall return only published and available products with their name, image, type, and catalog price range.
- E01: When a client selects a product type, the catalog shall return only products matching that type and shall expose a clear way to remove the filter.
- INV-1: When a product is inactive or unavailable, the public catalog shall omit it while continuing to return other eligible products.
- E01: When product data has no valid image, the interface shall render a stable branded fallback without hiding the product name or price.
- E01: When the client uses a mobile or desktop viewport, the catalog shall keep all product information readable without horizontal page scrolling.
- E01: When the catalog is requested under normal conditions, the primary content shall be visible within 3 seconds for at least 95% of measured requests.

## Implementation Notes

## Design Notes

Reutilizar PostgreSQL y `DATABASE_URL` de Compose; no hay ORM ni esquema. Mantener respuesta pequeña y aislada de pantallas/configurador futuros. Agregar precio numérico a combinaciones publicadas y agregarlos con `MIN`/`MAX` para el rango; EZM-15 conserva el precio final de una combinación seleccionada. Usar variables CSS para la paleta, League Spartan en títulos y Poppins en texto/UI; Horizon y activos no están disponibles, así que usar fallbacks legibles. `Docs/Identity.md` está incompleto.

## Verification

**Commands:**
- `npm --prefix Backend run build` — NestJS compila.
- `npm --prefix Backend test -- --runInBand` — pasan inclusión, filtro e INV-1.
- `npm --prefix Frontend test -- --runInBand` — pasan empty-state y fallback de imagen.
- `npm --prefix Frontend run build` — Next.js compila.
- `docker compose config --quiet` — configuración válida.
- `docker compose build` — imágenes construidas.

**Manual checks:**
- Con fixtures sintéticos, confirmar nombre/imagen/tipo/rango, filtro y exclusión de productos no públicos.
- Revisar carga, error, vacío y responsive en móvil/escritorio; sin scroll horizontal.
- Medir 100 solicitudes normales: al menos 95% muestran contenido en <=3 s.


