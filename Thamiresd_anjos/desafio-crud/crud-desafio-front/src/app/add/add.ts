import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LivroService } from '../services/livro';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add.html'
})
export class Add {

  livro = {
    titulo: '',
    autor: '',
    preco: 0,
    genero: ''
  };

  constructor(
    private service: LivroService,
    private router: Router
  ) {}

  save() {
    this.service.create(this.livro).subscribe(() => {
      alert('Livro criado com sucesso!');
      this.router.navigate(['/livros']);
    });
  }
}