import { OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { CatalogProduct, CatalogType } from './catalog.types';
export declare class CatalogService implements OnModuleDestroy {
    private readonly pool;
    constructor(pool: Pool);
    findProducts(type?: string): Promise<CatalogProduct[]>;
    findTypes(): Promise<CatalogType[]>;
    onModuleDestroy(): Promise<void>;
}
