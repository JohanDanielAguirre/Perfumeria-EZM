"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogService = void 0;
const common_1 = require("@nestjs/common");
const pg_1 = require("pg");
const catalog_constants_1 = require("./catalog.constants");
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
let CatalogService = class CatalogService {
    constructor(pool) {
        this.pool = pool;
    }
    async findProducts(type) {
        const result = await this.pool.query(PRODUCTS_QUERY, [type || null]);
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
    async findTypes() {
        const result = await this.pool.query(TYPES_QUERY);
        return result.rows;
    }
    async onModuleDestroy() {
        await this.pool.end();
    }
};
exports.CatalogService = CatalogService;
exports.CatalogService = CatalogService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(catalog_constants_1.CATALOG_POOL)),
    __metadata("design:paramtypes", [typeof (_a = typeof pg_1.Pool !== "undefined" && pg_1.Pool) === "function" ? _a : Object])
], CatalogService);
//# sourceMappingURL=catalog.service.js.map