import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list.component.html'
})
export class ListComponent implements OnInit {

  tasks: any[] = [];

  constructor(private service: TaskService) {}

  ngOnInit() {
    this.service.getAll().subscribe((data: any) => {
      this.tasks = data;
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => {
      this.tasks = this.tasks.filter(t => t.id !== id);
    });
  }
}