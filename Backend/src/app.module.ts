import { Controller, Get, Module } from '@nestjs/common';

@Controller()
class AppController {
  @Get()
  getStatus() {
    return { status: 'ok' };
  }
}

@Module({
  controllers: [AppController],
})
export class AppModule {}