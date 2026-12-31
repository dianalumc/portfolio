import type { Project } from './projects';

export const onpeProjects: Project[] = [
  {
    slug: 'claridad',
    title: 'Claridad',
    headline: 'Claridad: más personas pueden leer la misma información',
    summary: 'Opciones de accesibilidad para un portal de la ONPE.',
    categories: ['ux-ui', 'frontend'],
    tags: ['Accesibilidad', 'Diseño UX/UI', 'React'],
    cover: '/assets/card-claridad.svg',
    images: [],
    caseStudy: {
      intro:
        'Diseñé y programé en React las opciones de accesibilidad de Claridad, un portal de la ONPE que ya estaba consolidado. También preparé sus textos para traducirlos a lenguas originarias del Perú.',
      client: 'ONPE',
      year: '2025',
      role: 'Diseño UX/UI y desarrollo en React',
      team: 'Trabajo individual',
      tools: 'React',
      myWork: [
        'Diseño de las opciones de accesibilidad',
        'Desarrollo en React',
        'Preparación de los textos para traducirlos',
      ],
      teamWork: [],
      problem: [
        'El portal ya estaba definido y su contenido no debía cambiar. El reto era que más personas pudieran leerlo y entenderlo, sin rediseñarlo.',
      ],
      research: [],
      decisions: [],
      needs: {
        need: 'Necesidad',
        proposal: 'Lo que hice',
        rows: [
          { need: 'Leer con poca visión', proposal: 'Opción para agrandar el texto' },
          { need: 'Distinguir mejor el contenido', proposal: 'Modo de alto contraste' },
          { need: 'Ubicar el puntero', proposal: 'Cursor más visible' },
          {
            need: 'Leer en otra lengua',
            proposal:
              'Textos separados en archivos JSON, listos para traducir [COMPLETAR: ¿a 4 lenguas originarias? Confirmar cuáles]',
          },
        ],
      },
      solution: [
        'Un conjunto de opciones que cada persona activa según lo que necesita. Como los textos quedaron fuera del código, se puede agregar una lengua sin rehacer las pantallas.',
      ],
      feature: {
        title: 'Un portal listo para más lenguas',
        text: 'Los textos estaban escritos dentro del código. Los pasé todos a archivos JSON, uno por lengua, sin cambiar el contenido. Así, el portal puede mostrarse en español o en una lengua originaria, y quien traduce trabaja solo con los textos.',
        image: {
          src: '/assets/claridad-lenguas.svg',
          alt: 'Un bloque de página con un selector entre español y lengua originaria. Al lado, el archivo JSON de cada lengua, con los textos del título, el párrafo y el botón.',
          width: 960,
          height: 540,
        },
        caption: 'Ilustración del concepto. No es una pantalla real de Claridad.',
      },
      result: [
        'Las opciones se integraron a un portal existente, respetando su contenido y su identidad. No se hicieron pruebas con usuarios.',
      ],
      learnings: [
        'La accesibilidad también se puede sumar a un producto terminado. Hoy la probaría con personas que usan lector de pantalla y con hablantes de cada lengua.',
      ],
    },
  },
];
