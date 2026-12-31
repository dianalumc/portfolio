import type { Metric } from '../components/stats/stats';
import { forView } from './drafts';
import { oeceProjects } from './oece';
import { onpeProjects } from './onpe';
import { promperuProjects } from './promperu';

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

export const categories: Category[] = [
  {
    slug: 'ux-ui',
    label: 'Diseño UX/UI',
    description: 'Sistemas de diseño, flujos interactivos, wireframes y accesibilidad.',
    icon: 'pi pi-sparkles',
  },
  {
    slug: 'frontend',
    label: 'Frontend',
    description: 'Código semántico en Angular, componentes interactivos y animaciones fluidas.',
    icon: 'pi pi-code',
  },
  {
    slug: 'diseno-grafico',
    label: 'Diseño gráfico',
    description: 'Branding, ilustraciones con personalidad, identidad visual y diseño editorial.',
    icon: 'pi pi-palette',
  },
];

/** Los textos entre corchetes [COMPLETAR: ...] son datos que faltan: solo se ven en tu computadora. */
const all: Project[] = [
  ...oeceProjects,
  ...promperuProjects,
  ...onpeProjects,
  {
    slug: 'agrosur',
    title: 'AgroSur',
    summary: 'Sitio web para una agroexportadora peruana de maíz.',
    categories: ['ux-ui', 'frontend'],
    tags: ['Diseño UX/UI', 'Desarrollo web', 'Responsive'],
    cover: '/assets/card-agrosur.webp',
    images: [
      {
        src: '/assets/AgroSur_1.webp',
        alt: 'Presentación del sitio de Agro Sur Perú: logo, paleta, tipografías, página de inicio, página de productos y versión móvil.',
        width: 1400,
        height: 7899,
      },
    ],
    caseStudy: {
      client: 'Agro Sur Perú',
      year: '[COMPLETAR: año del proyecto; antes figuraba 2025]',
      role: 'Diseño UX/UI y desarrollo web',
      team: '[COMPLETAR: trabajo individual o integrantes del equipo]',
      tools: '[COMPLETAR: herramientas usadas]',
      myWork: ['Diseño UX/UI', 'Desarrollo web', 'Adaptación responsive'],
      teamWork: ['[COMPLETAR: qué hizo el equipo, o indicar que fue un trabajo individual]'],
      problem: ['[COMPLETAR: qué necesitaba el cliente y para quién]'],
      research: ['[COMPLETAR: qué investigaste y qué descubriste]'],
      decisions: ['[COMPLETAR: decisiones de diseño principales y por qué las tomaste]'],
      solution: [
        'Un sitio con secciones de Inicio, Nosotros, Productos y Contacto, formulario de contacto y versión móvil.',
      ],
      result: ['[COMPLETAR: resultado del proyecto y enlace al sitio, si está publicado]'],
      learnings: ['[COMPLETAR: qué aprendiste]'],
    },
  },
  {
    slug: 'muxsalu',
    title: 'MuxsaLu',
    summary: 'Identidad visual, mascota y packaging para una pastelería.',
    categories: ['diseno-grafico'],
    tags: ['Identidad', 'Dirección de arte', 'Editorial'],
    cover: '/assets/card-muxsalu.webp',
    images: [
      {
        src: '/assets/MuxsaLu_1.webp',
        alt: 'Identidad de Muxsa Lu: logo, paleta de colores, patrones y versiones del identificador.',
        width: 1400,
        height: 2638,
      },
      {
        src: '/assets/MuxsaLu_2.webp',
        alt: 'Aplicaciones de Muxsa Lu: papelería, tipografías, mascota Miski, brandbook, packaging, redes sociales, letrero y carta de productos.',
        width: 1400,
        height: 11118,
      },
    ],
    caseStudy: {
      client: 'Muxsa Lu [COMPLETAR: ¿cliente o marca propia?]',
      year: '2025',
      role: 'Identidad, dirección de arte y diseño editorial',
      team: '[COMPLETAR: trabajo individual o integrantes del equipo]',
      tools: '[COMPLETAR: herramientas usadas]',
      myWork: [
        'Identidad y dirección de arte',
        'Ilustración de la mascota Miski',
        'Packaging: caja para cupcakes y caja de chocolates',
        'Redes sociales: imagen de perfil, portada y formato para publicaciones',
      ],
      teamWork: ['[COMPLETAR: qué hizo el equipo, o indicar que fue un trabajo individual]'],
      problem: ['[COMPLETAR: qué necesitaba la marca y para quién]'],
      research: ['[COMPLETAR: qué investigaste y qué descubriste]'],
      decisions: ['[COMPLETAR: decisiones de diseño principales y por qué las tomaste]'],
      solution: [
        'Un sistema de identidad con logo, paleta, patrones, tipografías, mascota y brandbook, aplicado a papelería, packaging y redes sociales.',
      ],
      result: ['[COMPLETAR: resultado del proyecto y dónde se usa la identidad]'],
      learnings: ['[COMPLETAR: qué aprendiste]'],
    },
  },
  {
    slug: 'plastimet',
    title: 'Plastimet',
    headline: 'Plastimet: del catálogo a la cotización',
    summary: 'Web informativa con catálogo y cotizador de productos.',
    categories: ['ux-ui', 'frontend'],
    tags: ['Diseño UX/UI', 'Desarrollo web', 'Responsive', 'Cotizador'],
    cover: '/assets/card-plastimet.webp',
    images: [
      {
        src: '/assets/Plastimet_1.webp',
        alt: 'Presentación del sitio de Plastimet: logo, paleta, tipografías, inicio, catálogo por categorías, página institucional y cotizador en móvil.',
        width: 1400,
        height: 6930,
      },
    ],
    caseStudy: {
      intro:
        'Diseñé y programé la web de Plastimet, desde el inicio hasta el cotizador, para que sus clientes encuentren un producto y pidan su cotización en el mismo lugar.',
      client: 'Plastimet',
      year: '[COMPLETAR: confirmar año; antes figuraba 2024 y el diseño muestra 2021]',
      role: 'Diseño UX/UI y desarrollo web',
      team: '[COMPLETAR: trabajo individual o integrantes del equipo]',
      tools: 'PHP, JavaScript y base de datos',
      myWork: [
        'Entrevistas y pruebas con usuarios',
        'Diseño UX/UI',
        'Desarrollo web',
        'Adaptación responsive',
        'Base de datos',
        'Cotizador',
      ],
      teamWork: ['[COMPLETAR: qué hizo el equipo, o indicar que fue un trabajo individual]'],
      problem: [
        'La empresa tenía muchos productos, cada uno con su código. Necesitaba mostrarlos en orden y recibir solicitudes de cotización desde la web.',
      ],
      research: [
        'Hice entrevistas y pruebas con usuarios. [COMPLETAR: qué no entendieron o qué cambiaste después]',
      ],
      decisions: [
        { title: 'Catálogo con base de datos', text: 'Cada producto tiene foto, nombre y código.' },
        {
          title: 'Cotizador simple',
          text: 'El cliente elige sus productos y la solicitud llega a la empresa por correo.',
        },
        {
          title: 'Marca primero',
          text: 'Respeté la identidad de Plastimet y usé las fotos que nos entregaron.',
        },
      ],
      solution: [
        'Una plataforma informativa con catálogo de productos por categorías, cotizador y versión móvil.',
      ],
      result: [
        'Una web completa y adaptada a celular, con catálogo y solicitud de cotizaciones. [COMPLETAR: enlace, si sigue publicada]',
      ],
      learnings: [
        'Hoy manejaría tanta información de una forma más ligera: un buscador con filtros, carga por partes e imágenes optimizadas.',
      ],
    },
  },
];

export const projects = forView(all);

export function findProject(slug: string | null | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectsIn(category: CategorySlug): Project[] {
  return projects.filter((project) => project.categories.includes(category));
}

export function categoryLabels(project: Project): string {
  return categories
    .filter(({ slug }) => project.categories.includes(slug))
    .map(({ label }) => label)
    .join(' · ');
}
