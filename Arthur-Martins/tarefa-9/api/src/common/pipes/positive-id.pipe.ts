import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PositiveIdPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    const id = Number(value);

    if (isNaN(id) || id <= 0) {
      throw new BadRequestException('O ID deve ser um número positivo.');
    }

    return id;
  }
}