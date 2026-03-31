import { PartialType } from '@nestjs/mapped-types';
import { LivroDto } from './livros.dto';

export class UpdateLivroDto extends PartialType(LivroDto) {}
