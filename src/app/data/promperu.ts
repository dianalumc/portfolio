import type { CaseStudy, Project } from './projects';

/** Lo que falta en Perú Expert y el Simulador: solo se conoce lo que dice el portafolio en PDF. */
const pending: Omit<CaseStudy, 'client' | 'solution'> = {
  year: '[COMPLETAR: año del proyecto]',
  role: 'Diseño UX/UI y responsive',
  team: '[COMPLETAR: trabajo individual o integrantes del equipo]',
  tools: '[COMPLETAR: herramientas usadas]',
  myWork: ['Diseño UX/UI', 'Adaptación responsive'],
  teamWork: ['[COMPLETAR: qué hizo el equipo, o indicar que fue un trabajo individual]'],
  problem: ['[COMPLETAR: qué necesitaba el cliente y para quién]'],
  research: ['[COMPLETAR: qué investigaste y qué descubriste]'],
  decisions: ['[COMPLETAR: decisiones de diseño principales y por qué las tomaste]'],
  result: ['[COMPLETAR: resultado del proyecto y enlace, si está publicado]'],
  learnings: ['[COMPLETAR: qué aprendiste]'],
};

export const promperuProjects: Project[] = [
  {
    slug: 'peru-expert',
    title: 'Perú Expert',
    summary: 'Plataforma para exportar servicios del Perú.',
    categories: ['ux-ui'],
    tags: ['Diseño UX/UI', 'Responsive'],
    cover: '/assets/card-peru-expert.webp',
    images: [
      {
        src: '/assets/PeruExpert_1.webp',
        alt: 'Pantallas de Perú Expert en laptop y celular: registro de exportador, contratante e independiente, e inicio de sesión.',
        width: 1600,
        height: 1600,
      },
    ],
    caseStudy: {
      ...pending,
      client: 'Marca Perú',
      solution: [
        'Una plataforma con inicio de sesión y registro para exportadores, contratantes e independientes, con selección de sectores de interés y versión móvil.',
      ],
    },
  },
  {
    slug: 'planex',
    title: 'PlanEx',
    headline: 'PlanEx: exportar sin depender de contactos en el extranjero',
    summary: 'Plataforma de asesoría gratuita al exportador.',
    categories: ['ux-ui'],
    tags: ['Diseño UX/UI', 'Responsive'],
    cover: '/assets/card-planex.webp',
    images: [
      {
        src: '/assets/PlanEx_1.webp',
        alt: 'Pantallas de PlanEx en laptop y celular: inicio, análisis de mercado, matriz FODA, clase virtual y perfil de empresa.',
        width: 1600,
        height: 1600,
      },
    ],
    caseStudy: {
      intro:
        'Lideré el diseño UX/UI de PlanEx, una plataforma de PROMPERÚ que ayuda a los exportadores peruanos a armar su plan de exportación. Fueron cerca de 200 vistas, para computadora y celular, en unos tres meses.',
      metrics: [
        { value: '~200', label: 'vistas para computadora y celular' },
        { value: '~10', label: 'exportadores entrevistados por teléfono' },
        { value: '~3', label: 'meses de proyecto' },
      ],
      client: 'PROMPERÚ, a través de Fosbury',
      year: '[COMPLETAR: confirmar si fue 2023]',
      role: 'Líder de diseño UX/UI',
      team: '2 personas',
      tools: 'Figma',
      myWork: ['Entrevistas', 'Flujos', 'Diseño UX/UI', 'Adaptación responsive'],
      teamLabel: 'Qué hizo mi jefe',
      teamWork: ['Validó las propuestas', 'Aportó ideas'],
      problem: [
        'Varios exportadores ya habían vendido fuera del país, pero les resultaba muy complicado conseguir información. A veces no recibían respuesta, o tenían que resolverlo con amistades en el extranjero.',
        'PROMPERÚ quería facilitar ese proceso y animar a más personas a exportar.',
      ],
      research: [
        {
          title: 'Usuarios de PROMPERÚ',
          text: 'Me explicaron cómo funcionaba el proceso de exportación.',
        },
        {
          title: 'Exportadores',
          text: 'Recibí unos 20 contactos y conversé por teléfono con cerca de 10. Exportaban licores, granos y otros productos. También me contaron su experiencia en eventos.',
        },
        {
          title: 'Hallazgo',
          text: 'El problema no era la falta de interés. Les faltaba información clara, reunida en un solo lugar.',
        },
      ],
      decisions: [],
      needs: {
        need: 'Lo que necesitaban saber',
        proposal: 'Lo que propusimos',
        rows: [
          {
            need: 'Si podían enviar por avión o por mar',
            proposal: 'Orientación sobre el medio de transporte',
          },
          { need: 'Cuánto les costaría', proposal: 'Cálculo de costos' },
          { need: 'Con quién enviar su producto', proposal: 'Empresas que podían usar' },
          { need: 'Qué impuestos les correspondían', proposal: 'Cálculo según su rubro' },
          {
            need: 'Cómo llevar las cuentas y ver su avance',
            proposal: 'Módulo de contabilidad y estadísticas',
          },
        ],
      },
      solution: [
        'Una plataforma que reúne en un solo lugar la información y los cálculos para planificar una exportación. También incluye análisis de mercado, matriz FODA, clases virtuales y perfil de empresa.',
        'La diseñé para computadora y celular, respetando los lineamientos de marca de PROMPERÚ.',
      ],
      result: [
        'Cerca de 200 vistas finales, entregadas dentro del cronograma.',
        'Una sola plataforma para consultas que antes dependían de varias fuentes y contactos.',
        'La plataforma funcionaba con inicio de sesión, por eso aquí se muestra con imágenes del diseño.',
      ],
      learnings: [
        {
          title: 'Entender el tema es parte del diseño',
          text: 'Exportar era nuevo para mí. Tuve que aprender de transporte, costos e impuestos en poco tiempo, antes de poder simplificarlos para otros.',
        },
        {
          title: 'Un proyecto grande exige orden',
          text: 'Fue mi primer proyecto de este tamaño. Me enseñó a liderar, priorizar y sostener la consistencia con un plazo corto.',
        },
        {
          title: 'Qué haría distinto hoy',
          text: 'Haría pruebas con exportadores a mitad del proyecto y al final, no solo entrevistas al inicio. También incluiría la accesibilidad desde el comienzo, que en ese momento no era parte del encargo.',
        },
      ],
    },
  },
  {
    slug: 'simulador-financiero',
    title: 'Simulador Financiero',
    summary: 'Simulador de costos y diagnóstico financiero.',
    categories: ['ux-ui'],
    tags: ['Diseño UX/UI', 'Responsive'],
    cover: '/assets/card-simulador-financiero.webp',
    images: [
      {
        src: '/assets/SimuladorFinanciero_1.webp',
        alt: 'Pantallas del Simulador y Diagnóstico Financiero en laptop y celular: selección de producto, medios de pago, financiamiento y análisis.',
        width: 1600,
        height: 1600,
      },
    ],
    caseStudy: {
      ...pending,
      client: 'PROMPERÚ',
      solution: [
        'Un simulador de medios de pago, financiamiento, garantía y envío de dinero, y un diagnóstico financiero, con versión móvil.',
      ],
    },
  },
];
