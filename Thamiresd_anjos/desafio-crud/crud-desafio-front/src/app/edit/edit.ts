import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LivroService } from '../services/livro';
import { FormsModule } from '@angular/forms';
import { error } from 'console';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-edit',
  imports: [FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  id: number = 0;
  livro: any = {};

  constructor(
    private route: ActivatedRoute,
    private service: LivroService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(this.id).subscribe((data) => {
      this.livro = data;
    });
  }

 update() {
  const { id, ...livroSemId } = this.livro;

  this.service.update(this.id, livroSemId).subscribe({
    next: () => {
       alert('Livro atualizado com sucesso!');
      this.router.navigate(['/livros']).then(() => {
        window.location.reload();
      });
    },
    
  });
}
}