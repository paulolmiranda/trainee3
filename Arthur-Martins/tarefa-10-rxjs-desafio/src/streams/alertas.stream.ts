import { timer, switchMap, map, filter } from 'rxjs';
import {
  gerarEntregadorId,
  gerarAlerta,
} from '../utils/simulador.js';

function gerarIntervaloAleatorio() {
  return Math.floor(Math.random() * 5000) + 3000; // 3000 a 8000 ms
}

export const alertas$ = timer(gerarIntervaloAleatorio()).pipe(
  switchMap(() =>
    timer(gerarIntervaloAleatorio()).pipe(
      map(() => {
        const alerta = gerarAlerta();

        return {
         ...alerta,
         entregadorId: gerarEntregadorId(),
         timestamp: new Date(),
};
      })
    )
  )
);

export const alertasCriticos$ = alertas$.pipe(
  filter(
    (alerta) =>
      alerta.severidade === 'alta' ||
      alerta.severidade === 'media'
  )
);