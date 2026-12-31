import { isDevMode } from '@angular/core';

const key = 'vista';

/** Solo en tu computadora existen dos vistas: la tuya, con lo que falta, y la pública. */
export const isPrivate = isDevMode();
/** Muestra los textos [COMPLETAR: …]. En el sitio publicado siempre es false. */
export const showDrafts = isPrivate && localStorage.getItem(key) !== 'publica';

export function switchView() {
  localStorage.setItem(key, showDrafts ? 'publica' : 'mia');
  location.reload();
}

/** En la vista pública quita los textos que faltan; lo que queda vacío no se muestra. */
export function forView<T>(data: T): T {
  return showDrafts ? data : (clean(data) as T);
}

function clean(value: unknown): unknown {
  if (typeof value === 'string') return value.replace(/\s*\[COMPLETAR[^\]]*\]/g, '').trim();
  if (Array.isArray(value)) return value.map(clean).filter((item) => item !== '');
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, clean(item)]));
  return value;
}
