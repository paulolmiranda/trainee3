export const ENTREGADORES = ['ENT-001', 'ENT-002', 'ENT-003'];

export const randomEntregadorId = () => {
  return ENTREGADORES[Math.floor(Math.random() * ENTREGADORES.length)];
};
