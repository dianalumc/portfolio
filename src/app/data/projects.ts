import type { Metric } from '../components/stats/stats';
import { forView } from './drafts';
import english from '../i18n/cases.en.json';
import spanish from '../i18n/cases.es.json';
import { fill, language, t, translate } from '../i18n/i18n';

export type CategorySlug = 'ux-ui' | 'frontend' | 'diseno-grafico';

export interface Category {
  /** También es la URL del filtro: /proyectos/<slug> */
  slug: CategorySlug;
  label: string;
  description: string;
  icon: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Texto simple, o texto con un título corto. */
export type CaseItem = string | { title: string; text: string };

export interface CaseStudy {
  // Bloques opcionales: la plantilla solo muestra los que tengan contenido.
  intro?: string;
  note?: string;
  metrics?: Metric[];
  /** De qué son las cifras y de qué fecha. */
  metricsNote?: string;
  /** Decisiones como tabla: qué se necesitaba y qué se hizo. */
  needs?: { need: string; proposal: string; rows: { need: string; proposal: string }[] };
  comparison?: { before: string; proposal: string; reason: string }[];
  highlight?: {
    title: string;
    text: string;
    views: { title: string; text: string; rows: { label: string; detail: string }[] }[];
    caption: string;
    after?: string;
  };
  /** Una parte de la solución que merece su propia imagen. */
  feature?: { title: string; text: string; image: ProjectImage; caption: string };
  guidelines?: { title: string; text: string }[];
  steps?: { title: string; text: string }[];
  /** Qué recibe desarrollo, por capas. Sin textos, la sección no se muestra. */
  handoffText?: string;
  handoff?: { title: string; text: string; accent?: boolean }[];
  /** Fichas de este UI kit que sirven de ejemplo. */
  samples?: { title: string; text: string; link: string }[];
  /** Invitación a ver una demostración, antes del siguiente proyecto. */
  demo?: { title: string; text: string; label: string; link: string };
  products?: { title: string; text: string; badge?: string; projectSlug?: string }[];

  client: string;
  year: string;
  role: string;
  team: string;
  tools: string;
  /** Qué hizo Diana. */
  myWork: string[];
  /** Más datos de la ficha. */
  facts?: { label: string; value: string }[];
  accessibility?: CaseItem[];
  /** Título de teamWork; si falta, “Qué hizo el equipo”. */
  teamLabel?: string;
  /** Qué hizo el resto del equipo. */
  teamWork: string[];
  problem: CaseItem[];
  research: CaseItem[];
  decisions: CaseItem[];
  solution: CaseItem[];
  result: CaseItem[];
  learnings: CaseItem[];
}

export interface Project {
  /** URL del caso: /proyectos/<slug>. No puede coincidir con el slug de una categoría. */
  slug: string;
  /** Guardado, pero fuera del sitio hasta completar su información. */
  hidden?: boolean;
  title: string;
  /** Título largo del caso; si falta se usa title. */
  headline?: string;
  /** Final del título largo, con franjita. Si headline empieza con “title:”, la franjita va ahí. */
  headlineEnd?: string;
  /** Unos 50 caracteres, para que ocupe 2 líneas en la tarjeta. */
  summary: string;
  categories: CategorySlug[];
  tags: string[];
  cover: string;
  images: ProjectImage[];
  caseStudy: CaseStudy;
}

const allCategories: Category[] = [
  { slug: 'ux-ui', icon: 'pi pi-desktop', ...t.categories['ux-ui'] },
  { slug: 'frontend', icon: 'pi pi-code', ...t.categories.frontend },
  { slug: 'diseno-grafico', icon: 'pi pi-palette', ...t.categories['diseno-grafico'] },
];

/**
 * Los casos están en i18n/cases.es.json y su traducción en i18n/cases.en.json, en el mismo orden.
 * Los textos entre corchetes [COMPLETAR: ...] son datos que faltan: solo se ven en tu computadora.
 * OECE usa ilustraciones por confidencialidad: no agregar pantallas, código ni detalles internos.
 */
const all = translate(spanish as Project[], language === 'en' ? english : null);

export const projects = forView(all.filter(({ hidden }) => !hidden));

export function findProject(slug: string | null | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectsIn(category: CategorySlug): Project[] {
  return projects.filter((project) => project.categories.includes(category));
}

/** Una categoría sin proyectos no tiene página ni filtro. */
export const categories = allCategories.filter(({ slug }) => projectsIn(slug).length);

export function categoryLabels(project: Project): string {
  return categories
    .filter(({ slug }) => project.categories.includes(slug))
    .map(({ label }) => label)
    .join(' · ');
}

/** La cantidad se cuenta: nunca se escribe a mano. */
export const projectCount = (count: number) => fill(count === 1 ? t.common.oneProject : t.common.manyProjects, { count });
