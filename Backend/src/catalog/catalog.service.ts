import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { CATALOG_POOL } from './catalog.constants';
import { CatalogProduct, CatalogRow, CatalogType } from './catalog.types';

const PRODUCTS_QUERY = `
  SELECT
    p.id,
    p.name,
    p.image_url AS "imageUrl",
    p.product_type AS type,
    p.fragrance_classification AS classification,
    p.olfactory_notes AS notes,
    p.fragrance_author AS author,
    p.origin,
    MIN(v.price)::text AS "minPrice",
    MAX(v.price)::text AS "maxPrice"
  FROM catalog_products p
  INNER JOIN catalog_product_types product_type
    ON product_type.name = p.product_type
    AND product_type.is_published = TRUE
  INNER JOIN catalog_product_variants v
    ON v.product_id = p.id
    AND v.is_published = TRUE
    AND v.is_available = TRUE
  WHERE p.is_published = TRUE
    AND p.is_available = TRUE
    AND ($1::text IS NULL OR p.product_type = $1)
  GROUP BY p.id, p.name, p.image_url, p.product_type,
    p.fragrance_classification, p.olfactory_notes, p.fragrance_author, p.origin
  ORDER BY p.name, p.id
`;

const TYPES_QUERY = `
  SELECT
    name,
    image_url AS "imageUrl",
    description
  FROM catalog_product_types
  WHERE is_published = TRUE
  ORDER BY name
`;

@Injectable()
export class CatalogService implements OnModuleDestroy {
  constructor(@Inject(CATALOG_POOL) private readonly pool: Pool) {}

  async findProducts(type?: string): Promise<CatalogProduct[]> {
    const result = await this.pool.query<CatalogRow>(PRODUCTS_QUERY, [type || null]);

    return result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      imageUrl: row.imageUrl,
      type: row.type,
      classification: row.classification,
      notes: row.notes,
      author: row.author,
      origin: row.origin,
      priceRange: {
        min: row.minPrice,
        max: row.maxPrice,
      },
    }));
  }

  async findTypes(): Promise<CatalogType[]> {
    const result = await this.pool.query<CatalogType>(TYPES_QUERY);
    return result.rows;
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}