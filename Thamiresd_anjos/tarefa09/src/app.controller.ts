import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { MeuPipe } from './user/meu.pipe';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  testarPipe(@Param('tipo', MeuPipe) tipo: string) {
    return `Vocé entrou como ${tipo}`;
  }
}
