import { tap } from 'rxjs/operators';

export function logComTimestamp(label?: string) {
  return tap((valor) => {

    const agora = new Date();

    const horario = agora.toLocaleTimeString('pt-BR', {
      hour12: false
    }) + '.' + agora.getMilliseconds();

    if (label) {
      console.log(`[${label}] ${horario} →`, valor);
    } else {
      console.log(`${horario} →`, valor);
    }

  });
}