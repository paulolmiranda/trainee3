import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormArray, FormRecord } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {

  formulario = new FormGroup({
    nomeFuncionario: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, Validators.minLength(6)]),

    nomeLivro: new FormControl('', [Validators.required, Validators.minLength(3)]),
    paginas: new FormControl('', [Validators.required, Validators.min(1), Validators.max(10000)]),
    dataPublicacao: new FormControl('', [Validators.required]),
    descricao: new FormControl('', [Validators.required, Validators.minLength(10)]),
    genero: new FormControl(null, [Validators.required]),

    aceite: new FormControl(false),

    generoAutor: new FormControl('', [Validators.required]),

     autores: new FormArray([
    new FormControl('')
  ]),

  idiomas: new FormRecord({
  portugues: new FormControl(false),
  ingles: new FormControl(false),
  espanhol: new FormControl(false)
})
  });

  get autores() {
  return this.formulario.get('autores') as FormArray;
}
adicionarAutor() {
  this.autores.push(new FormControl(''));
}
removerAutor(index: number) {
  this.autores.removeAt(index);
}

adicionarIdioma(nome: string) {
  (this.formulario.get('idiomas') as FormRecord<FormControl>)
  .addControl(nome, new FormControl(false));
}

  enviar() {
    if (this.formulario.valid) {
      console.log('Dados enviados:', this.formulario.value);
    } else {
      console.log('Formulário inválido');
    }
  }
  

}