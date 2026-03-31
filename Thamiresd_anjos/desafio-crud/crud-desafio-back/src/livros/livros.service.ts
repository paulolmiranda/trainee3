import { Injectable ,NotFoundException } from '@nestjs/common';
import { Livro } from './entities/livro.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class LivrosService {

  constructor(
    @InjectRepository(Livro)
    private readonly livroRepository: Repository<Livro>,
  ){}
  async create(userData: Partial<Livro>): Promise<Livro> {
  const livro = this.livroRepository.create(userData);
    return await this.livroRepository.save(livro);
  }

  async findAll() {
    return await this.livroRepository.find();
  }

 async findOne(id: number): Promise<Livro> {
    const livro = await this.livroRepository.findOneBy({id});

    if(!livro){
        throw new NotFoundException('Livro não encontrado');
    }
    return livro;   
}

    async update(id: number, livroData: Partial<Livro>): Promise<Livro> {
      const result = await this.livroRepository.update(id, livroData);
//effected é a quantidade de registros afetados pela operação, se for 0, significa que o livro não foi encontrado para atualização
      if(result.affected === 0){
        throw new NotFoundException('Livro não encontrado');
      }      
      return this.findOne(id);
    }

    async remove (id: number): Promise<void> {
      const result = await this.livroRepository.delete(id);

      if(result.affected === 0){
        throw new NotFoundException('Livro não encontrado');
      }
    }
}
