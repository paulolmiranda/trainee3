import { interval, scan, map, catchError, retry, of } from 'rxjs';
import {
  gerarEntregadorId,
  gerarStatusPedido,
} from '../utils/simulador.js';

// ======================================================
// STREAM BASE (COM ERRO)
// ======================================================

export const pedidos$ = interval(2000).pipe(
  map(() => {
    // 10% de chance de erro
    if (Math.random() < 0.1) {
      throw new Error('Falha na comunicação com o servidor');
    }

    return {
      pedidoId: Math.floor(Math.random() * 1000),
      status: gerarStatusPedido(),
      entregadorId: gerarEntregadorId(),
      timestamp: new Date(),
    };
  })
);

// ======================================================
// STREAM TRATADO (SEGURO)
// ======================================================

export const pedidosTratado$ = pedidos$.pipe(
  retry(3),

  catchError((error) => {
    console.log('ERRO CAPTURADO (stream):', error.message);

    return of({
      status: 'erro',
      mensagem: error.message,
      entregadorId: 'ERRO',
      timestamp: new Date(),
    });
  })
);

// ======================================================
// CONTAGEM DE STATUS (AGORA SEGURA)
// ======================================================

export const statusCount$ = pedidosTratado$.pipe(
  scan((acc, pedido: any) => {
    // ignora erro
    if (pedido.status === 'erro') {
      return acc;
    }

    const status = pedido.status as
      | 'coletado'
      | 'em_rota'
      | 'entregue'
      | 'falhou';

    acc[status] = (acc[status] || 0) + 1;

    return acc;
  }, {} as Record<'coletado' | 'em_rota' | 'entregue' | 'falhou', number>)
);