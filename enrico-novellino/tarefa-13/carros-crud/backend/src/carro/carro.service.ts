import { Injectable } from '@nestjs/common';
import { CreateCarroDto } from './dto/create-carro.dto';
import { UpdateCarroDto } from './dto/update-carro.dto';
import { Carro } from './entities/carro.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CarroService {
  constructor(
    @InjectRepository(Carro)
    private carrosRepositorio: Repository<Carro>,
  ){}

  create(createCarroDto: CreateCarroDto) {
    console.log(createCarroDto)
    const novoCarro = this.carrosRepositorio.create(createCarroDto)
    return this.carrosRepositorio.save(novoCarro)
  }

  findAll(): Promise<Carro[]> {
    return this.carrosRepositorio.find()
  }

  findOne(id: number): Promise<Carro | null> {
    return this.carrosRepositorio.findOneBy({ id })
  }

  update(id: number, updateCarroDto: UpdateCarroDto) {
    return this.carrosRepositorio.update(id, updateCarroDto)
  }

  async remove(id: number): Promise<void> {
    await this.carrosRepositorio.delete(id)
  }
}
