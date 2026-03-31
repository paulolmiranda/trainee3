import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// - Aqui defini uma interface Carro para ter o molde e acessar os atributos do objeto
export interface Carro {
  id?: number
  marca: string
  modelo: string
  cor: string
  ano: number
  preco: number
}

@Injectable({
  providedIn: 'root',
})
export class CarroService {
  private apiUrl = 'http://localhost:3000/carro'

  constructor(
    private http: HttpClient
  ) {}

  listarCarros(): Observable<Carro[]> {
    return this.http.get<Carro[]>(this.apiUrl)
  }
  criarCarro(carro: Carro): Observable<Carro> {
    return this.http.post<Carro>(this.apiUrl, carro)
  }
  deletarCarro(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`)
  }
  buscarPorId(id: number) {
    return this.http.get<Carro>(`${this.apiUrl}/${id}`)
  }
  atualizarCarro(id: number, carro: Carro) {
    return this.http.patch<Carro>(`${this.apiUrl}/${id}`, carro)
  }
}