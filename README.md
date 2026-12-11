# Perfumeria-EZM

## Development with Docker

The project contains a NestJS API, a Next.js frontend, and a PostgreSQL database.

Start the services from the repository root:

```bash
docker compose up --build
```

The frontend is available at http://localhost:3000, the API at http://localhost:3001, and PostgreSQL at `localhost:5432`.

The default database credentials in `docker-compose.yml` are for local development only. Override them with environment variables before using this setup outside a local machine. The API receives its connection string as `DATABASE_URL`; add a database driver or ORM when implementing persistence.

Stop the services with `docker compose down`. PostgreSQL data is kept in the `postgres_data` volume; use `docker compose down -v` only when you intend to delete that data.