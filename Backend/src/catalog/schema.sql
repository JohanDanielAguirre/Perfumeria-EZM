CREATE TABLE IF NOT EXISTS catalog_products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT,
  product_type TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  is_available BOOLEAN NOT NULL DEFAULT FALSE
);

ALTER TABLE catalog_products
  ADD COLUMN IF NOT EXISTS fragrance_classification TEXT,
  ADD COLUMN IF NOT EXISTS olfactory_notes TEXT,
  ADD COLUMN IF NOT EXISTS fragrance_author TEXT,
  ADD COLUMN IF NOT EXISTS origin TEXT;

CREATE TABLE IF NOT EXISTS catalog_product_variants (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  is_available BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS catalog_product_types (
  name TEXT PRIMARY KEY,
  image_url TEXT,
  description TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS catalog_products_public_type_idx
  ON catalog_products (product_type)
  WHERE is_published = TRUE AND is_available = TRUE;

CREATE INDEX IF NOT EXISTS catalog_variants_public_product_idx
  ON catalog_product_variants (product_id)
  WHERE is_published = TRUE AND is_available = TRUE;