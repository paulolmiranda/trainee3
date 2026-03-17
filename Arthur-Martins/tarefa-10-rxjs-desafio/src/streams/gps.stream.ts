import { interval, filter, map } from 'rxjs';
import {
  gerarEntregadorId,
  gerarCoordenadas,
  gerarVelocidade,
} from '../utils/simulador.js';

export const gps$ = interval(1000).pipe(
  map(() => {
    const { lat, lng } = gerarCoordenadas();

    return {
      entregadorId: gerarEntregadorId(),
      lat,
      lng,
      velocidade: gerarVelocidade(),
      timestamp: new Date(),
    };
  })
);

//  velocidade suspeita (>60)
export const velocidadeSuspeita$ = gps$.pipe(
  filter((gps) => gps.velocidade > 60)
);

//  gps enriquecido (região)
export const gpsEnriquecido$ = gps$.pipe(
  map((gps) => ({
    ...gps,
    regiao: gps.lat > 0 ? 'Norte' : 'Sul',
  }))
);