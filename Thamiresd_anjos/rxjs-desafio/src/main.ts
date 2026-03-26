import { filter, map, withLatestFrom, retry, catchError, scan, takeUntil } from 'rxjs/operators';
import { gps$ } from './streams/gps.stream';
import { pedidos$ } from './streams/pedidos.stream';
import { alertas$ } from './streams/alertas.stream';
import { combineLatest, of, Subject } from 'rxjs';
import { logComTimestamp } from './operadores/custom.operadores';

const destroy$ = new Subject<void>();

let totalGps = 0;
let totalPedidos = 0;
let totalAlertas = 0;
let totalEmergencias = 0;


const velocidadeAlta = (dado: any) => dado.velocidade > 60;

const velocidadeSuspeita$ = gps$.pipe(
  filter(velocidadeAlta)
);


const statusCount$ = pedidos$.pipe(
  scan((acc: any, pedido: any) => {
    acc[pedido.status] = (acc[pedido.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
);

statusCount$
  .pipe(takeUntil(destroy$))
  .subscribe(count => {
    totalPedidos++;
    console.log(' Contagem de status:', count);
  });

const alertasCriticos$ = alertas$.pipe(
  filter(alerta => alerta.severidade === 'alta' || alerta.severidade === 'media')
);

alertasCriticos$
  .pipe(takeUntil(destroy$))
  .subscribe(alerta => {
    totalAlertas++;
    console.log(' Alerta crítico:', alerta);
  });


const gpsEnriquecido$ = gps$.pipe(
  map((dado: any) => ({
    ...dado,
    regiao: dado.lat > 0 ? 'Norte' : 'Sul'
  }))
);

gpsEnriquecido$
  .pipe(takeUntil(destroy$))
  .subscribe(dado => {
    totalGps++;
    console.log(' GPS enriquecido:', dado);
  });
velocidadeSuspeita$.subscribe(data =>
  console.log('VELOCIDADE SUSPEITA:', data)
);

statusCount$.subscribe( data =>
  console.log('STATUS COUNT ' ,data)
);

alertasCriticos$.subscribe(data =>
  console.log('ALERTA CRÍTICO:', data)
);

gpsEnriquecido$.subscribe(data =>
  console.log('GPS ENRIQUECIDO:', data)
);


gps$.subscribe((data :any )=> console.log('GPS:', data));
pedidos$.subscribe((data: any )=> console.log('PEDIDO:', data));
alertas$.subscribe((data: any) => console.log('ALERTA:', data));

const painelEntregador$ = combineLatest([gps$, pedidos$]).pipe(
  map(([gps, pedido]: any) => ({
    entregadorId: gps.entregadorId,

    ultimaLocalizacao: {
      lat: gps.lat,
      lng: gps.lng,
      velocidade: gps.velocidade
    },

    ultimoStatus: pedido.status,

    ultimaAtualizacao: new Date()
  }))
);

painelEntregador$
  .pipe(takeUntil(destroy$))
  .subscribe(painel => {
    console.log(' Painel do entregador:', painel);
  });

const velocidadeAlta$ = gps$.pipe(
  filter((gps: any) => gps.velocidade > 60)
);

const emergencia$ = alertas$.pipe(

  filter((alerta: any) => alerta.severidade === 'alta'),

  withLatestFrom(velocidadeAlta$),

  filter(([alerta, gps]: any) => alerta.entregadorId === gps.entregadorId),

  map(([alerta, gps]: any) => ({
    entregadorId: alerta.entregadorId,
    alerta: alerta.tipo,
    velocidade: gps.velocidade,
    mensagem: ' Emergência detectada'
  }))
);

emergencia$
  .pipe(takeUntil(destroy$))
  .subscribe(e => {
    totalEmergencias++;
    console.log(' Emergência:', e);
  });

const pedidosTratados$ = pedidos$.pipe(

  retry(3),

  catchError((erro) => {
    console.log('Erro capturado:', erro);

    return of({
      status: 'erro',
      mensagem: 'Falha na comunicação com o servidor'
    });
  })

);

pedidosTratados$
  .pipe(takeUntil(destroy$))
  .subscribe(p => {
    console.log(' Pedido tratado:', p);
  });

setTimeout(() => {

  console.log('\n Encerrando streams...\n');

  destroy$.next();
  destroy$.complete();

  console.log(' RESUMO FINAL');
  console.log('GPS processados:', totalGps);
  console.log('Pedidos processados:', totalPedidos);
  console.log('Alertas processados:', totalAlertas);
  console.log('Emergências detectadas:', totalEmergencias);

}, 30000);

gps$
.pipe(
  logComTimestamp('GPS'),
  filter((x:any )=> x.velocidade > 60)
)
.subscribe(dado => {
  console.log('Velocidade alta:', dado);
});
