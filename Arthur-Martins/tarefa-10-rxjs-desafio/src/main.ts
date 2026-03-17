import { logComTimestamp } from './operadores/custom.operadores.js';
import {
  combineLatest,
  filter,
  map,
  withLatestFrom,
  catchError,
  retry,
  of,
  Subject,
  takeUntil
} from 'rxjs';

// streams base
import { gps$ } from './streams/gps.stream.js';
import { pedidos$ } from './streams/pedidos.stream.js';
import { alertas$ } from './streams/alertas.stream.js';

// streams derivados
import {
  velocidadeSuspeita$,
  gpsEnriquecido$
} from './streams/gps.stream.js';

import { statusCount$ } from './streams/pedidos.stream.js';
import { alertasCriticos$ } from './streams/alertas.stream.js';

// ======================================================
// CONTROLE DE CICLO DE VIDA
// ======================================================

const destroy$ = new Subject<void>();

setTimeout(() => {
  console.log('Encerrando streams...');

  destroy$.next();
  destroy$.complete();
}, 30000);


// ======================================================
// TAREFA 4 — TRATAMENTO DE ERRO
// ======================================================

const pedidosTratado$ = pedidos$.pipe(
  retry(3),

  catchError((error) => {
    console.log('ERRO CAPTURADO:', error.message);

    return of({
      status: 'erro',
      mensagem: error.message,
      entregadorId: 'ERRO',
    });
  })
);


// ======================================================
// TAREFA 3.1 — PAINEL ENTREGADOR
// ======================================================

const painelEntregador$ = combineLatest([gps$, pedidosTratado$]).pipe(
  filter(([gps, pedido]: any) => gps.entregadorId === pedido.entregadorId),

  map(([gps, pedido]: any) => ({
    entregadorId: gps.entregadorId,
    ultimaLocalizacao: {
      lat: gps.lat,
      lng: gps.lng,
      velocidade: gps.velocidade,
    },
    ultimoStatus: pedido.status,
    ultimaAtualizacao: new Date(),
  }))
);


// ======================================================
// TAREFA 3.2 — EMERGÊNCIA
// ======================================================

const emergencia$ = alertas$.pipe(
  filter((alerta: any) => alerta.severidade === 'alta'),

  withLatestFrom(gps$),

  filter(([alerta, gps]: any) => {
    const mesmoEntregador = alerta.entregadorId === gps.entregadorId;
    const velocidadeAlta = gps.velocidade > 60;

    const diferencaTempo =
      Math.abs(
        new Date(alerta.timestamp).getTime() -
        new Date(gps.timestamp).getTime()
      ) <= 5000;

    return mesmoEntregador && velocidadeAlta && diferencaTempo;
  }),

  map(([alerta, gps]: any) => ({
    entregadorId: alerta.entregadorId,
    alerta: alerta.tipo,
    velocidade: gps.velocidade,
    timestamp: new Date(),
  }))
);


// ======================================================
// CONTADORES (RESUMO FINAL)
// ======================================================

let totalGPS = 0;
let totalPedidos = 0;
let totalAlertas = 0;


// ======================================================
// SUBSCRIBES (COM TAKEUNTIL)
// ======================================================

gps$
  .pipe(
    logComTimestamp('GPS'),
    takeUntil(destroy$)
  )
  .subscribe(() => {
    totalGPS++;
  });

pedidosTratado$
  .pipe(takeUntil(destroy$))
  .subscribe((pedido: any) => {
    totalPedidos++;
    console.log('PEDIDO:', pedido);
  });

alertas$
  .pipe(takeUntil(destroy$))
  .subscribe((alerta: any) => {
    totalAlertas++;
    console.log('ALERTA:', alerta);
  });

velocidadeSuspeita$
  .pipe(takeUntil(destroy$))
  .subscribe((data: any) => {
    console.log('VELOCIDADE SUSPEITA:', data);
  });

statusCount$
  .pipe(takeUntil(destroy$))
  .subscribe((data: any) => {
    console.log('STATUS COUNT:', data);
  });

alertasCriticos$
  .pipe(takeUntil(destroy$))
  .subscribe((data: any) => {
    console.log('ALERTA CRITICO:', data);
  });

gpsEnriquecido$
  .pipe(takeUntil(destroy$))
  .subscribe((data: any) => {
    console.log('GPS ENRIQUECIDO:', data);
  });

painelEntregador$
  .pipe(takeUntil(destroy$))
  .subscribe((data: any) => {
    console.log('PAINEL ENTREGADOR:', data);
  });

emergencia$
  .pipe(
    logComTimestamp('EMERGENCIA'),
    takeUntil(destroy$)
  )
  .subscribe((data: any) => {
    console.log('EMERGENCIA:', data);
  });


// ======================================================
// RESUMO FINAL
// ======================================================

setTimeout(() => {
  console.log('\nRESUMO FINAL:');
  console.log('GPS:', totalGPS);
  console.log('Pedidos:', totalPedidos);
  console.log('Alertas:', totalAlertas);
}, 31000);