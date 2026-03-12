import { Observable } from 'rxjs';
import { randomEntregadorId } from '../utils/simulador';
export const gps$ = new Observable((subscriber) => {

  setInterval(() => {
    subscriber.next({
    entregadorId: randomEntregadorId(),
      lat: Math.random() * 180 - 90,
      lng: Math.random() * 360 - 180,
      velocidade: Math.floor(Math.random() * 80),
      timestamp: new Date()
    });
  }, 1000);

});

gps$.subscribe(dado => console.log(dado));