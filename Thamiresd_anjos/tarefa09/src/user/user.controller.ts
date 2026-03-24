import { Controller, Post, Body, Get, Param, Patch, Delete } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { MeuPipe } from './meu.pipe';

@Controller('user')
export class UserController {

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return createUserDto;
  }

  @Get(':tipo')
  testar(@Param('tipo', MeuPipe) tipo: string) {
    return `Você entrou como ${tipo}`;
  }

  @Patch(":tipo")
  atualizar(@Param('tipo', MeuPipe) tipo: string) {
    return `Você atualizou seu perfil como ${tipo}`;
  }
  @Delete(":tipo")
  deletar(@Param('tipo', MeuPipe) tipo: string) {
    return `Você deletou seu perfil como ${tipo}`;
  }
}