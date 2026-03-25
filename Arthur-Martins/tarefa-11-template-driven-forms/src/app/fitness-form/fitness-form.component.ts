import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fitness-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './fitness-form.component.html',
  styleUrls: ['./fitness-form.component.css']
})
export class FitnessFormComponent {
user = {
  nome: '',
  email: '',
  idade: null,
  peso: null,
  altura: null,
  objetivo: '',
  nivelAtividade: '',
  frequencia: '',
  restricoes: false,
  treinos: [] as string[],
  observacoes: ''
};

onSubmit(form: any) {
  console.log('Dados:', this.user);
  console.log('Form:', form);
}

onCheckboxChange(event: any) {
  const value = event.target.value;

  if (event.target.checked) {
    this.user.treinos.push(value);
  } else {
    const index = this.user.treinos.indexOf(value);
    if (index >= 0) {
      this.user.treinos.splice(index, 1);
    }
  }
}
}

