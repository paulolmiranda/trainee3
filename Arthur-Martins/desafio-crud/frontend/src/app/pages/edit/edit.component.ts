import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.component.html'
})
export class EditComponent implements OnInit {

  id: number = 0;

  form: any = {};

  constructor(
    private service: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.id = id;

    this.service.getAll().subscribe((tasks: any[]) => {
      this.form = tasks.find(t => t.id == id);
    });
  }

  update() {
    this.service.update(this.id, this.form).subscribe(() => {
      alert('Tarefa atualizada com sucesso');
      this.router.navigate(['/']);
    });
  }
}