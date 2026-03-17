import { tap } from 'rxjs';

export function logComTimestamp(label?: string) {
  return tap((value) => {
    const agora = new Date();

    const horario = agora.toLocaleTimeString('pt-BR', {
      hour12: false,
    }) + '.' + agora.getMilliseconds();

    const prefixo = label ? `[${label}]` : '';

    console.log(`${prefixo} ${horario} →`, value);
  });
}