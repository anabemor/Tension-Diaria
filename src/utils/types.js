export function createRegistro({ sistolica, diastolica, pulsaciones }) {
  return {
    id: crypto.randomUUID(),
    sistolica: Number(sistolica),
    diastolica: Number(diastolica),
    pulsaciones: Number(pulsaciones),
    fecha: new Date().toISOString(),
  };
}