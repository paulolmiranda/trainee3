// Aqui estão as importações do cadastro-carro.component.ts
import { Component, OnInit } from '@angular/core'; // 
import { Carro, CarroService } from '../services/carro.service';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-carro-cadastro',
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro-carro.component.html',
  styleUrl: './cadastro-carro.component.scss',
  standalone: true
})
export class CadastroCarrosComponent implements OnInit {
  carroId: number | null = null
  
  carroForm = new FormGroup({
    marca: new FormControl(''),
    modelo: new FormControl(''),
    cor: new FormControl(''),
    ano: new FormControl(0),
    preco: new FormControl(0)
  })

  constructor(
    private carroService: CarroService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const urlId = this.route.snapshot.paramMap.get('id')
    if(urlId) {
      this.carroId = Number(urlId)
      this.carroService.buscarPorId(this.carroId).subscribe(
        (dados) => {
          this.carroForm.patchValue(dados)
        }
      )
    }
  }


  salvarCarro() {
    const dadosDoCarro = this.carroForm.value as Carro
    if(this.carroId){
      this.carroService.atualizarCarro(this.carroId, dadosDoCarro).subscribe(
        () => {
          this.router.navigate(['/'])
        }
      )
    } else {
      this.carroService.criarCarro(dadosDoCarro).subscribe(
      () => {
        this.router.navigate(['/'])
      })
    }
  }
}
