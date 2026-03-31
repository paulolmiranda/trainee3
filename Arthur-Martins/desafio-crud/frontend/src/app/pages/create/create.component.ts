import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create.component.html'
})
export class CreateComponent {

  form = {
    title: '',
    description: '',
    deadline: '',
    status: 'PENDENTE'
  };

  constructor(
    private service: TaskService,
    private router: Router
  ) {}

  save() {
    this.service.create(this.form).subscribe(() => {
      alert('Tarefa criada com sucesso');
      this.router.navigate(['/']);
    });
  }
}