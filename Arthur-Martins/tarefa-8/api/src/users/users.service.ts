import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  create(dto: CreateUserDto) {
    const db = this.databaseService.getConnection();

    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        [dto.name, dto.email],
        function (err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, ...dto });
        },
      );
    });
  }

  findAll() {
    const db = this.databaseService.getConnection();

    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM users', [], (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });
  }

  findOne(id: number) {
    const db = this.databaseService.getConnection();

    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
        if (err) return reject(err);
        resolve(row);
      });
    });
  }

  update(id: number, dto: UpdateUserDto) {
  const db = this.databaseService.getConnection();

  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE users 
       SET name = COALESCE(?, name),
           email = COALESCE(?, email)
       WHERE id = ?`,
      [dto.name ?? null, dto.email ?? null, id],
      function (err) {
        if (err) return reject(err);
        resolve({ message: 'User updated successfully' });
      },
    );
  });
}

  remove(id: number) {
    const db = this.databaseService.getConnection();

    return new Promise((resolve, reject) => {
      db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
        if (err) return reject(err);
        resolve({ message: 'User deleted successfully' });
      });
    });
  }
}
