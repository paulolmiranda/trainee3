import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MeuFormularioComponent } from './formulario/contato.component'; 

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    MeuFormularioComponent 
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-angular');
}

// import {Component} from '@angular/core';
// import {FormsModule} from '@angular/forms';
// @Component({
//   imports: [FormsModule],
//   template: `
//     <main>
//       <h2>Hello {{ firstName }}!</h2>
//       <input type="text" [(ngModel)]="firstName" />
//     </main>
//   `,
// })
// export class App {
//   firstName = 'Ada';
// }
