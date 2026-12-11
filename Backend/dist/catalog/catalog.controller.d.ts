import { CatalogService } from './catalog.service';
export declare class CatalogController {
    private readonly catalogService;
    constructor(catalogService: CatalogService);
    findProducts(type?: string): Promise<import("./catalog.types").CatalogProduct[]>;
    findTypes(): Promise<import("./catalog.types").CatalogType[]>;
}
