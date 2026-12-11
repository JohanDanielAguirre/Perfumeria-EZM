import { Controller, Get, Query } from '@nestjs/common';
import { CatalogService } from './catalog.service';

@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get('products')
  findProducts(@Query('type') type?: string) {
    return this.catalogService.findProducts(type?.trim() || undefined);
  }

  @Get('types')
  findTypes() {
    return this.catalogService.findTypes();
  }
}