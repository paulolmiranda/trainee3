import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Carro, CarroService } from '../services/carro.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-carros',
  imports: [RouterLink, CommonModule],
  standalone: true,
  templateUrl: './lista-carros.component.html',
  styleUrl: './lista-carros.component.scss',
})
export class ListaCarrosComponent implements OnInit {
  carros: Carro[] = []

  constructor(
    private carroService: CarroService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.buscarCarro()
  }

  buscarCarro() {
    this.carroService.listarCarros().subscribe({
      next: (dados) => {
        this.carros = [...dados]
        this.cdr.detectChanges()
      }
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
