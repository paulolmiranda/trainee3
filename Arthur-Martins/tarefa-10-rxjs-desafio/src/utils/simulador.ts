export function gerarEntregadorId(): string {
  const id = Math.floor(Math.random() * 3) + 1;
  return `ENT-00${id}`;
}

export function gerarCoordenadas() {
  return {
    lat: parseFloat((Math.random() * 180 - 90).toFixed(6)),
    lng: parseFloat((Math.random() * 360 - 180).toFixed(6)),
  };
}

export function gerarVelocidade(): number {
  return Math.floor(Math.random() * 80); // 0 a 80 km/h
}

export function gerarStatusPedido() {
  const status = ['coletado', 'em_rota', 'entregue', 'falhou'];
  return status[Math.floor(Math.random() * status.length)];
}

export function gerarAlerta() {
  const tipos = ['atraso', 'veiculo_parado', 'rota_desviada'];
  const severidades = ['baixa', 'media', 'alta'];

  return {
    tipo: tipos[Math.floor(Math.random() * tipos.length)],
    mensagem: 'Alerta gerado automaticamente',
    severidade: severidades[Math.floor(Math.random() * severidades.length)],
  };
}