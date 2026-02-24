import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(dto: CreateUserDto) {
    const db = this.databaseService.getConnection();

    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        [dto.name, dto.email],
        function (err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, ...dto });
        },
      );
    });

    return result;
  }

  async findAll() {
    const db = this.databaseService.getConnection();

    const users = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM users', [], (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });

    return users;
  }

  async findOne(id: number) {
    const db = this.databaseService.getConnection();

    const user = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
        if (err) return reject(err);
        resolve(row);
      });
    });

    return user;
  }

  async update(id: number, dto: UpdateUserDto) {
    const db = this.databaseService.getConnection();

    await new Promise((resolve, reject) => {
      db.run(
        `UPDATE users 
         SET name = COALESCE(?, name),
             email = COALESCE(?, email)
         WHERE id = ?`,
        [dto.name ?? null, dto.email ?? null, id],
        function (err) {
          if (err) return reject(err);
          resolve(true);
        },
      );
    });

    return { message: 'User updated successfully' };
  }

  async remove(id: number) {
    const db = this.databaseService.getConnection();

    await new Promise((resolve, reject) => {
      db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
        if (err) return reject(err);
        resolve(true);
      });
    });

    return { message: 'User deleted successfully' };
  }
}