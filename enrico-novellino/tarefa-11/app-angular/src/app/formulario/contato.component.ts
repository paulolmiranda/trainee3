import { Component, importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-contato',
  standalone: true, 
  imports: [FormsModule], 
  templateUrl: './contato.component.html',
  styleUrl: './contato.component.css'
})
export class MeuFormularioComponent {
  dadosCliente = {
    nome: '',
    email: '',
    idade: '',
    cpf: '', 
    telefone: '',
    data_nascimento: '',
    cep: '',
    endereco: '',
    senha: '',
    termos_lgpd: ''
  };

  salvar() {
    console.log('Dados enviados:', this.dadosCliente);
  }
}