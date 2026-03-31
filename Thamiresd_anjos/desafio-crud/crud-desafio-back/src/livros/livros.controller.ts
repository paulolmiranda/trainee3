import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { LivrosService } from './livros.service';
import { Livro } from './entities/livro.entity';
import { LivroDto } from './dto/livros.dto';
import { UpdateLivroDto } from './dto/update-livro.dto';

@Controller('livros')
export class LivrosController {
  constructor(private readonly livrosService: LivrosService) {}

  @Post()
  async create(@Body() livros: LivroDto): Promise<Livro> {
    return await this.livrosService.create(livros);
  }

  @Get()
  async findAll(): Promise<Livro[]> {
    return await this.livrosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<LivroDto> {
    return await this.livrosService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body()livro: UpdateLivroDto): Promise<Livro> {
    console.log('ID recebido:', id);
    return await this.livrosService.update(id, livro);
  }
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.livrosService.remove(id);
  }
}