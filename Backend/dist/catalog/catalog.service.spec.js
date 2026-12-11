"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const catalog_service_1 = require("./catalog.service");
describe('CatalogService', () => {
    const publicRow = {
        id: 'demo-fragrance-01',
        name: 'Fragancia demo 01',
        imageUrl: null,
        type: 'Perfumería',
        classification: 'Clasificación demo',
        notes: 'Notas olfativas demo',
        author: 'Autoría de demostración',
        origin: 'Origen de demostración',
        minPrice: '17.50',
        maxPrice: '22.00',
    };
    function makeService(rows) {
        const pool = {
            query: jest.fn().mockResolvedValue({ rows }),
            end: jest.fn(),
        };
        return { service: new catalog_service_1.CatalogService(pool), pool };
    }
    it('returns the product name, image, type, and public variant price range', async () => {
        const { service, pool } = makeService([publicRow]);
        await expect(service.findProducts()).resolves.toEqual([
            {
                id: 'demo-fragrance-01',
                name: 'Fragancia demo 01',
                imageUrl: null,
                type: 'Perfumería',
                classification: 'Clasificación demo',
                notes: 'Notas olfativas demo',
                author: 'Autoría de demostración',
                origin: 'Origen de demostración',
                priceRange: { min: '17.50', max: '22.00' },
            },
        ]);
        expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('MIN(v.price)'), [null]);
        expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('p.fragrance_classification AS classification'), [null]);
    });
    it('retains null fragrance metadata as stable optional fields', async () => {
        const partialRow = {
            ...publicRow,
            classification: null,
            notes: null,
            author: null,
            origin: null,
        };
        const { service } = makeService([partialRow]);
        await expect(service.findProducts()).resolves.toEqual([
            {
                id: 'demo-fragrance-01',
                name: 'Fragancia demo 01',
                imageUrl: null,
                type: 'Perfumería',
                classification: null,
                notes: null,
                author: null,
                origin: null,
                priceRange: { min: '17.50', max: '22.00' },
            },
        ]);
    });
    it('passes a selected type as a parameter to the public products query', async () => {
        const { service, pool } = makeService([publicRow]);
        await service.findProducts('Perfumería');
        expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('p.product_type = $1'), ['Perfumería']);
    });
    it('requires products, types, and variants to be published and available', async () => {
        const { service, pool } = makeService([]);
        await expect(service.findProducts()).resolves.toEqual([]);
        const query = pool.query.mock.calls[0][0];
        expect(query).toContain('p.is_published = TRUE');
        expect(query).toContain('p.is_available = TRUE');
        expect(query).toContain('JOIN catalog_product_types product_type');
        expect(query).toContain('INNER JOIN catalog_product_variants v');
        expect(query).toContain('product_type.is_published = TRUE');
        expect(query).toContain('v.is_published = TRUE');
        expect(query).toContain('v.is_available = TRUE');
        expect(query).toContain('p.fragrance_classification');
        expect(query).toContain('p.olfactory_notes');
        expect(query).toContain('p.fragrance_author');
        expect(query).toContain('p.origin');
    });
    it('returns published type metadata while retaining types with missing metadata', async () => {
        const rows = [
            { name: 'Perfumería', imageUrl: null, description: 'Fragancias para tu ritmo.' },
            { name: 'Loción', imageUrl: null, description: null },
        ];
        const { service, pool } = makeService(rows);
        await expect(service.findTypes()).resolves.toEqual(rows);
        const query = pool.query.mock.calls[0][0];
        expect(query).toContain('FROM catalog_product_types');
        expect(query).toContain('WHERE is_published = TRUE');
        expect(query).toContain('image_url AS "imageUrl"');
    });
});
//# sourceMappingURL=catalog.service.spec.js.map