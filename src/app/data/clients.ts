import type { Metric } from '../components/stats/stats';
import { forView } from './drafts';

/** Una entidad y los proyectos que hice ahí. */
export interface Client {
  slug: string;
  name: string;
  period?: string;
  /** Tipo de trabajo; solo en el resumen del inicio. */
  kind?: string;
  /** Dato principal del resumen. Tiene que ser real. */
  highlight?: string;
  headline: string;
  text: string;
  role?: string;
  metrics?: Metric[];
  /** Slugs de data/projects.ts, en el orden en que se muestran. */
  projectSlugs: string[];
  /** Productos que aún no tienen caso. No cuentan como proyectos. */
  pending?: { title: string; text: string }[];
}

const all: Client[] = [
  {
    slug: 'promperu',
    name: 'PROMPERÚ',
    kind: 'Plataformas web · UX/UI',
    highlight: '3 plataformas',
    headline: 'Plataformas para quienes exportan',
    text: 'Diseñé tres plataformas digitales, adaptadas a computadora y celular.',
    role: 'Diseño UX/UI y responsive',
    projectSlugs: ['peru-expert', 'planex', 'simulador-financiero'],
  },
  {
    slug: 'onpe',
    name: 'ONPE',
    period: '2025',
    kind: 'Accesibilidad · React',
    highlight: 'Diseño y desarrollo',
    headline: 'Más personas pueden leer la misma información',
    text: 'Diseñé y programé las opciones de accesibilidad del portal Claridad.',
    role: 'Diseño UX/UI y desarrollo en React',
    projectSlugs: ['claridad'],
  },
];

/** En la vista pública, una entidad sin información todavía no aparece. */
export const clients = forView(all).filter(({ headline }) => headline);
