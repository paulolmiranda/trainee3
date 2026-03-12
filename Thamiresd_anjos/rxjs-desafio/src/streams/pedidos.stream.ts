import { Observable } from 'rxjs';
import { randomEntregadorId } from '../utils/simulador';

export const pedidos$ = new Observable((subscriber) => {
  setInterval(() => {

    if (Math.random() < 0.1) {
      subscriber.error('Falha na comunicação com o servidor');
      return;
    }

    subscriber.next({
      pedidoId: `PED-${Math.floor(Math.random()*1000)+1}`,
      entregadorId: randomEntregadorId(),
      status: ['em_rota', 'entregue', 'falhou'][Math.floor(Math.random() * 3)],
      timestamp: new Date()
    });

  }, 2000);
});

pedidos$.subscribe(dado => console.log(dado));