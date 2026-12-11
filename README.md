# Perfumeria-EZM

## Development with Docker

The project contains a NestJS API, a Next.js frontend, and a PostgreSQL database.

Start the services from the repository root:

```bash
docker compose up --build
```

The frontend is available at http://localhost:3000, the API at http://localhost:3001, and PostgreSQL at `localhost:5432`.

The catalog uses PostgreSQL through `DATABASE_URL`. On a new database volume, Compose creates the catalog tables and inserts clearly synthetic demonstration rows. These fixtures have no real product imagery and must be replaced with approved catalog data before production use.

The API exposes `GET /catalog/products` and `GET /catalog/types`. Add `?type=Perfumería` to filter products by a published type. Only published and available products with at least one published, available variant are returned; each product's range is aggregated from those variants. `GET /` remains the health check.

`GET /catalog/types` returns published type records with `name`, nullable `imageUrl`, and nullable `description`. The `catalog_product_types` table stores this metadata separately from products; `is_published` controls public visibility, while missing images or descriptions do not hide a type. Local fixtures are synthetic and use no product-type images.

The SQL files in `Backend/src/catalog/` are mounted into PostgreSQL's initialization directory. PostgreSQL runs those scripts only when it initializes an empty data directory. To apply them to an existing local volume without deleting data, run:

```bash
docker compose exec -T postgres psql -U perfumeria -d perfumeria -f /docker-entrypoint-initdb.d/001-catalog-schema.sql
docker compose exec -T postgres psql -U perfumeria -d perfumeria -f /docker-entrypoint-initdb.d/002-catalog-fixtures.sql
```

The schema uses idempotent `CREATE TABLE IF NOT EXISTS`; fixture reruns add only missing product types and upsert the synthetic demo products and variants. Existing type metadata and publication state are preserved. Do not use `docker compose down -v` to apply the scripts; that command deletes the database volume.

The default database credentials in `docker-compose.yml` are for local development only. Override them with environment variables before using this setup outside a local machine. The API allows browser requests only from `FRONTEND_ORIGIN`, configured as `http://localhost:3000` for Compose.

Stop the services with `docker compose down`. PostgreSQL data is kept in the `postgres_data` volume; use `docker compose down -v` only when you intend to delete that data.