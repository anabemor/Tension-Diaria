const KEY = "registros_tension";

export function getRegistros() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export function saveRegistro(registro) {
  const registros = getRegistros();
  registros.push(registro);
  localStorage.setItem(KEY, JSON.stringify(registros));
}

export function clearRegistros() {
  localStorage.removeItem(KEY);
}