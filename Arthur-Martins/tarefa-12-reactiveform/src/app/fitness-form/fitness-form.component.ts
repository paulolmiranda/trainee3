import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormArray, FormRecord } from '@angular/forms';

@Component({
  selector: 'app-fitness-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './fitness-form.component.html',
  styleUrls: ['./fitness-form.component.css']
})
export class FitnessFormComponent implements OnInit {

  form!: FormGroup;

  ngOnInit() {
    this.form = new FormGroup({
      nome: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      idade: new FormControl(null, [Validators.required, Validators.min(12)]),
      peso: new FormControl(null),
      altura: new FormControl(null),
      objetivo: new FormControl('', Validators.required),
      nivelAtividade: new FormControl('', Validators.required),
      frequencia: new FormControl('', Validators.required),
      restricoes: new FormControl(false),

      // FormArray (checkboxes)
      treinos: new FormArray([
        new FormControl(false), // Musculação
        new FormControl(false), // Cardio
        new FormControl(false), // Funcional
        new FormControl(false)  // Crossfit
      ]),

      observacoes: new FormControl(''),

      // FormRecord (estrutura dinâmica)
      extras: new FormRecord({
        suplemento: new FormControl(''),
        alergia: new FormControl('')
      })
    });
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Dados:', this.form.value);
      alert('Formulário enviado com sucesso');
      this.form.reset();
    }
  }

  // getter para facilitar uso no HTML
  get treinos() {
    return this.form.get('treinos') as FormArray;
  }
}