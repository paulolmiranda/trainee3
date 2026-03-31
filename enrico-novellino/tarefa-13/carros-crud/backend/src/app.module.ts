import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarroModule } from './carro/carro.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    // Conexão com o banco de dados (PostgresSQL)
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '4o:1%OL$6aD4',
      database: 'test',
      autoLoadEntities: true, 
      synchronize: true,
    }),
    CarroModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
