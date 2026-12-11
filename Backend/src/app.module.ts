import { Controller, Get, Inject, Module } from '@nestjs/common';
import { Pool } from 'pg';
import { CatalogController } from './catalog/catalog.controller';
import { CATALOG_POOL } from './catalog/catalog.constants';
import { CatalogService } from './catalog/catalog.service';

@Controller()
class AppController {
  @Get()
  getStatus() {
    return { status: 'ok' };
  }
}

@Module({
  controllers: [AppController, CatalogController],
  providers: [
    {
      provide: CATALOG_POOL,
      useFactory: () => new Pool({ connectionString: process.env.DATABASE_URL }),
    },
    CatalogService,
  ],
})
export class AppModule {}