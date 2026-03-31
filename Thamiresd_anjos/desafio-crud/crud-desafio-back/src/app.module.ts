import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LivrosModule } from './livros/livros.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Livro } from './livros/entities/livro.entity';

@Module({
  imports: [LivrosModule, TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '8429',
    database: 'db_Livros',
    entities:[Livro],
    synchronize: true,

  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
