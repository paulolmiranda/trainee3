import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskModule } from './task/task.module';
import { appConfig } from './config/app.config';

@Module({
  imports: [
    TypeOrmModule.forRoot(appConfig.database),
    TaskModule,
  ],
})
export class AppModule {}