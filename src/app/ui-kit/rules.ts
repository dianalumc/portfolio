import type { Level } from './level-tag';
import changelogJson from './rules/changelog.json';
import componentsJson from './rules/components.json';
import dataTypesJson from './rules/data-types.json';
import iconsJson from './rules/icons.json';
import patternsJson from './rules/patterns.json';
import writingJson from './rules/writing.json';

/** Tipos de los JSON de ./rules, la única fuente de los lineamientos. */
/** Lo que necesita quien la programa. Solo la tienen las fichas ya completas. */
export interface Handoff {
  /** Sin id, el estado no existe en la pieza y el texto explica por qué. */
  states: { id?: string; name: string; text: string }[];
  sizes: { name: string; desktop: string; mobile: string }[];
  notes: { title: string; text: string }[];
  limits: string[];
}

export interface ComponentRule {
  id: string;
  name: string;
  selector: string;
  atomic: Level;
  summary: string;
  when: string[];
  do: string[];
  dont: string[];
  a11y: string[];
  api: { name: string; type: string; default: string; text: string }[];
  tokens: string[];
  usedIn: string[];
  handoff?: Handoff;
  /** Pieza propia de la marca: en el menú va dentro de Branding. */
  brand?: boolean;
  /** Cómo se activa su estado de carga; si falta, la pieza no lo necesita. */
  skeleton?: string;
  /** Enlace al diseño; si falta, la ficha no muestra esa fila. */
  figma?: string;
}

export interface Pattern {
  code: string;
  kind: string;
  name: string;
  when: string;
  components: string[];
  screen: { label: string; link: string };
  steps: { title: string; text: string }[];
  cases: { title: string; text: string }[];
}

export interface DataType {
  name: string;
  use: string;
  format: string;
  rule: string;
  message?: string;
  no: string;
  yes: string;
}

export const componentRules = componentsJson as ComponentRule[];
export const patterns: Pattern[] = patternsJson;
export const writingRules = writingJson;
export const dataTypes: DataType[] = dataTypesJson;
/**
 * Una versión por publicación: lo que cambia antes de publicar se suma a la primera.
 * Solo entran componentes, UX writing y variables.
 */
export interface Release {
  version: string;
  date: string;
  areas: { name: string; items: { type: string; text: string; components?: string[] }[] }[];
}

export const changelog = changelogJson as Release[];
/** Cuánto tiene el UI kit. Se cuenta desde los JSON: nunca se escribe a mano. */
export const counts = {
  icons: iconsJson.flatMap(({ icons }) => icons).length,
  components: componentRules.length,
};

/** Los organismos y los layouts cambian de forma según el equipo; el resto solo ocupa el ancho que le dan. */
export const isResponsive = (rule?: ComponentRule) => rule?.atomic === 'Organismo' || rule?.atomic === 'Layout';

/** Versiones en las que cambió una pieza, de la más nueva a la más antigua. */
export const versionsOf = (id: string) =>
  changelog.filter(({ areas }) => areas.some(({ items }) => items.some(({ components }) => components?.includes(id)))).map(({ version }) => version);

export function findRule(id: string | null | undefined) {
  return componentRules.find((rule) => rule.id === id);
}
