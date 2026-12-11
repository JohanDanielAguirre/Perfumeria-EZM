INSERT INTO catalog_product_types (name, image_url, description, is_published)
VALUES
  ('Perfumería', NULL, 'Fragancias para acompañar tu piel y tu ritmo.', TRUE),
  ('Splash', NULL, 'Aromas ligeros para refrescar tu día.', TRUE),
  ('Loción', NULL, NULL, TRUE),
  ('Crema corporal', NULL, 'Cuidado cotidiano con un toque de aroma.', TRUE),
  ('Aromaterapia', NULL, 'Aromas para crear un refugio en tus espacios.', TRUE)
ON CONFLICT (name) DO NOTHING;

INSERT INTO catalog_products (
  id,
  name,
  image_url,
  product_type,
  fragrance_classification,
  olfactory_notes,
  fragrance_author,
  origin,
  is_published,
  is_available
)
VALUES
  ('demo-fragrance-01', 'Fragancia demo 01', NULL, 'Perfumería', 'Clasificación demo', 'Notas olfativas demo', 'Autoría de demostración', 'Origen de demostración', TRUE, TRUE),
  ('demo-mist-02', 'Bruma demo 02', NULL, 'Perfumería', NULL, NULL, NULL, NULL, TRUE, TRUE),
  ('demo-candle-03', 'Vela demo 03', NULL, 'Aromaterapia', 'Clasificación demo aromaterapia', 'Notas olfativas demo aromaterapia', NULL, NULL, TRUE, TRUE),
  ('demo-hidden-04', 'Producto demo no publicado', NULL, 'Perfumería', 'Clasificación demo oculta', 'Notas demo ocultas', 'Autoría oculta', 'Origen oculto', FALSE, TRUE),
  ('demo-unavailable-05', 'Producto demo no disponible', NULL, 'Perfumería', 'Clasificación demo no disponible', 'Notas demo no disponibles', NULL, NULL, TRUE, FALSE)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  image_url = EXCLUDED.image_url,
  product_type = EXCLUDED.product_type,
  fragrance_classification = EXCLUDED.fragrance_classification,
  olfactory_notes = EXCLUDED.olfactory_notes,
  fragrance_author = EXCLUDED.fragrance_author,
  origin = EXCLUDED.origin,
  is_published = EXCLUDED.is_published,
  is_available = EXCLUDED.is_available;

INSERT INTO catalog_product_variants (id, product_id, price, is_published, is_available)
VALUES
  ('demo-fragrance-01-small', 'demo-fragrance-01', 17.50, TRUE, TRUE),
  ('demo-fragrance-01-large', 'demo-fragrance-01', 22.00, TRUE, TRUE),
  ('demo-fragrance-01-unpublished', 'demo-fragrance-01', 29.00, FALSE, TRUE),
  ('demo-mist-02-standard', 'demo-mist-02', 12.00, TRUE, TRUE),
  ('demo-candle-03-standard', 'demo-candle-03', 15.00, TRUE, TRUE),
  ('demo-hidden-04-standard', 'demo-hidden-04', 8.00, TRUE, TRUE),
  ('demo-unavailable-05-standard', 'demo-unavailable-05', 9.00, TRUE, TRUE)
ON CONFLICT (id) DO UPDATE SET
  product_id = EXCLUDED.product_id,
  price = EXCLUDED.price,
  is_published = EXCLUDED.is_published,
  is_available = EXCLUDED.is_available;