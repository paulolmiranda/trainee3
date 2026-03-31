import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Carro, CarroService } from './services/carro.service';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  // Aqui atribuimos 'carros' ao Carro
  carros: Carro[] = []

  carroForm = new FormGroup({
      marca: new FormControl(''),
      modelo: new FormControl(''),
      cor: new FormControl(''),
      ano: new FormControl(2024),
      preco: new FormControl(0)
    })

  constructor(private carroService: CarroService) {}

  ngOnInit(): void {
    this.buscarCarro()
  }

  buscarCarro() {
    this.carroService.listarCarros().subscribe(
      (dados) => {
        this.carros = dados
    })
  }
  salvarCarro() {
    const dadosDoCarro = this.carroForm.value as Carro
    this.carroService.criarCarro(dadosDoCarro).subscribe(
      () => {
        this.buscarCarro()
    })
  }
  deletarCarro(dado: Carro) {
    if(dado.id){
      this.carroService.deletarCarro(dado.id).subscribe(
      () => {
        this.buscarCarro()
      })
    }
  }
}