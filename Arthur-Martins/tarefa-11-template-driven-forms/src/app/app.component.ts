import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FitnessFormComponent } from './fitness-form/fitness-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FitnessFormComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {}