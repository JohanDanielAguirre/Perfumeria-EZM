export interface CatalogRow {
    id: string;
    name: string;
    imageUrl: string | null;
    type: string;
    classification: string | null;
    notes: string | null;
    author: string | null;
    origin: string | null;
    minPrice: string;
    maxPrice: string;
}
export interface CatalogProduct {
    id: string;
    name: string;
    imageUrl: string | null;
    type: string;
    classification: string | null;
    notes: string | null;
    author: string | null;
    origin: string | null;
    priceRange: {
        min: string;
        max: string;
    };
}
export interface CatalogType {
    name: string;
    imageUrl: string | null;
    description: string | null;
}
