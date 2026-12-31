import en from './en.json';
import es from './es.json';

export type Language = 'es' | 'en';

/** index.html lo decide antes de pintar: el de ?lang=, el guardado o español. */
export const language: Language = document.documentElement.lang === 'en' ? 'en' : 'es';

// Si a en.json le falta un texto de es.json, el proyecto no compila
const languages: Record<Language, typeof es> = { es, en };

/** Textos del sitio en el idioma elegido. */
export const t = languages[language];

/** Completa los espacios de un texto: fill('Ver todos ({count})', { count: 9 }). */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}

/** Abre esta misma página en el otro idioma. */
export function switchLanguage() {
  const url = new URL(location.href);
  url.searchParams.set('lang', language === 'es' ? 'en' : 'es');
  location.assign(url);
}

/** Pone los textos traducidos sobre los originales. Lo que falta se queda en español. */
export function translate<T>(original: T, translated: unknown): T {
  if (translated === undefined || translated === null) return original;
  if (Array.isArray(original)) {
    const items = translated as unknown[];
    return original.map((item, index) => translate(item, items[index])) as T;
  }
  if (original && typeof original === 'object') {
    const texts = translated as Record<string, unknown>;
    return Object.fromEntries(Object.entries(original).map(([key, value]) => [key, translate(value, texts[key])])) as T;
  }
  return translated as T;
}
