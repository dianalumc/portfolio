import type { Metric } from '../components/stats/stats';
import { t } from '../i18n/i18n';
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
  { slug: 'oece', name: 'OECE', ...t.clients.oece, projectSlugs: ['ui-kit-oece', 'seace-4'] },
  { slug: 'promperu', name: 'PROMPERÚ', ...t.clients.promperu, projectSlugs: ['peru-expert', 'planex', 'simulador-financiero'] },
  { slug: 'onpe', name: 'ONPE', ...t.clients.onpe, projectSlugs: ['claridad'] },
];

/** En la vista pública, una entidad sin información todavía no aparece. */
export const clients = forView(all).filter(({ headline }) => headline);
