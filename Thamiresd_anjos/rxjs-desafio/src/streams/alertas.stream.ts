import { timer, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { randomEntregadorId } from '../utils/simulador';

export const alertas$ = timer(Math.floor(Math.random() * 5000) + 3000).pipe(
  switchMap(() => {
    return of({
      tipo: ['atraso', 'veiculo_parado', 'rota_desviada'][Math.floor(Math.random() * 3)],
      entregadorId: randomEntregadorId(),
      mensagem: 'Alerta gerado pelo sistema',
      severidade: ['baixa', 'media', 'alta'][Math.floor(Math.random() * 3)],
    });
  })
);

alertas$.subscribe(alerta => console.log(alerta));