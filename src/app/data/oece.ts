import type { Project } from './projects';

/**
 * Casos de OECE. Por confidencialidad usan ilustraciones: no agregar pantallas,
 * código ni detalles internos sin permiso de la entidad.
 */
export const oeceProjects: Project[] = [
  {
    slug: 'seace-4',
    title: 'SEACE 4.0',
    headline: 'SEACE 4.0: de revisar documentos a mano a un flujo digital trazable',
    summary: 'Prototipo del sistema de contrataciones públicas.',
    categories: ['ux-ui'],
    tags: ['Liderazgo UX/UI', 'Prototipado', 'Investigación'],
    cover: '/assets/card-seace.svg',
    images: [],
    caseStudy: {
      intro:
        'Lideré el prototipo priorizado base de SEACE 4.0, el sistema de contrataciones públicas del Perú, para validarlo con usuarios y entidades antes de desarrollarlo.',
      note: 'Por confidencialidad, este caso usa ilustraciones y no muestra pantallas reales. El proyecto está en pausa.',
      metrics: [
        { value: '~500', label: 'pantallas, entre todo el equipo' },
        { value: '3', label: 'eventos con entidades' },
        { value: '~15', label: 'entidades representadas en cada evento' },
      ],
      client: 'OECE',
      year: '2025 – 2026',
      role: 'Líder transversal de UX/UI',
      team: 'En Ejecución: 2 diseñadores UX. Además, entre 4 y 5 analistas y 2 usuarios.',
      tools: 'Figma, design system propio y Angular',
      myWork: [
        'Prototipo base: estructura y patrones',
        'Módulo completo de Actuaciones Preparatorias',
        'Módulo completo de Selección',
      ],
      teamWork: [
        'Módulo de Ejecución: 2 diseñadores UX lo adaptaron a partir del prototipo base',
        'Los analistas y usuarios aportaron su conocimiento del proceso',
      ],
      problem: [
        'Buena parte del proceso de selección se hacía a mano: se revisaban documentos uno por uno y las actas se armaban en Excel. La ejecución contractual casi no existía en digital.',
        'Esto tomaba tiempo, facilitaba errores y hacía difícil seguir qué se revisó y qué se observó.',
      ],
      research: [
        { title: 'Usuarios primarios', text: 'Nos explicaban los flujos en el día a día.' },
        {
          title: 'Entidades',
          text: 'Vieron los avances del prototipo en tres eventos y los comentaron como futuros usuarios.',
        },
        {
          title: 'Hallazgo',
          text: 'Selección y Ejecución compartían una misma necesidad: presentar, revisar y calificar requisitos.',
        },
      ],
      decisions: [
        'Estas fueron las decisiones principales y por qué las tomamos.',
      ],
      comparison: [
        {
          before: 'Documentos revisados a mano',
          proposal: 'Adjuntar cada documento en el requisito que le corresponde',
          reason: 'Saber qué se presentó y qué falta',
        },
        {
          before: 'Observaciones dispersas',
          proposal: 'Comentar u observar un requisito específico',
          reason: 'Dejar claro qué se debe corregir',
        },
        {
          before: 'Puntajes calculados a mano',
          proposal: 'Calcular el total cuando existe una fórmula',
          reason: 'Reducir errores',
        },
        {
          before: 'Orden armado manualmente',
          proposal: 'Generar la lista según el puntaje',
          reason: 'Mostrar el resultado con claridad',
        },
        {
          before: 'Actas en Excel',
          proposal: 'Generar el acta al final, con las observaciones',
          reason: 'Evitar volver a escribir la información',
        },
      ],
      highlight: {
        title: 'Lo que los usuarios nos hicieron cambiar',
        text: 'Habíamos pensado en un archivo por requisito, pero la norma también permite presentar varios juntos. Algunos suben 15 requisitos por separado y otros un solo PDF de 15 páginas. Diseñé dos formas de revisar para que ambas valgan igual.',
        views: [
          {
            title: 'Vista vinculada',
            text: 'Cada archivo se abre desde su requisito.',
            rows: [
              { label: 'Requisito 1', detail: 'requisito-1.pdf' },
              { label: 'Requisito 2', detail: 'requisito-2.pdf' },
              { label: 'Requisito 3', detail: 'requisito-3.pdf' },
            ],
          },
          {
            title: 'Vista libre',
            text: 'Un botón muestra todos los documentos subidos, sin depender de un requisito.',
            rows: [
              { label: 'requisitos-1-al-3.pdf', detail: '3 requisitos' },
              { label: 'requisito-4.pdf', detail: '1 requisito' },
            ],
          },
        ],
        caption: 'Ilustración del concepto. No son pantallas reales de SEACE.',
        after:
          'También nos contaron que la subida fallaba a veces por el peso de los archivos. Coordinamos con OTI cuánto espacio se podía dar a cada usuario para guardar sus documentos.',
      },
      solution: [
        'Un mismo patrón para dos momentos del proceso: una parte presenta sus requisitos y la otra los revisa, comenta y califica.',
        'Mi prototipo base definió la estructura y los patrones, para que los tres módulos se sintieran como un solo sistema.',
        'El equipo también evaluó propuestas de inteligencia artificial para apoyar partes del proceso. No las detallo por confidencialidad.',
      ],
      steps: [
        { title: 'Presentar', text: 'Se adjuntan los documentos.' },
        { title: 'Revisar', text: 'Se comenta u observa cada requisito.' },
        { title: 'Calificar', text: 'El sistema calcula puntajes y ordena resultados.' },
        { title: 'Acta', text: 'Se genera al final, con las observaciones.' },
      ],
      result: [
        'Un patrón común para presentar y calificar requisitos en Selección y Ejecución.',
        'Casos especiales de carga de documentos detectados antes de llegar a producción.',
        'La evaluación fue cualitativa, porque el proyecto está en pausa. Cuando se retome, mediría el tiempo de revisión por expediente, los errores en puntajes y las veces que un acta debe corregirse.',
      ],
      learnings: [
        {
          title: 'Primero la base, luego los módulos',
          text: 'No empezaría todos los módulos en paralelo: cada cambio de uno afectaba a los otros y terminamos con cuatro versiones de los prototipos. Hoy cerraría primero los componentes y patrones comunes, y validaría un flujo completo.',
        },
        {
          title: 'La norma también es un requisito de diseño',
          text: 'Revisar desde el inicio las distintas formas que permite evita diseñar solo para el caso ideal.',
        },
      ],
    },
  },
  {
    slug: 'ui-kit-oece',
    title: 'UI kit de OECE',
    headline: 'De un UI kit básico a',
    headlineEnd: 'un sistema común',
    summary: 'Componentes y librerías para 26 productos.',
    categories: ['ux-ui', 'frontend'],
    tags: ['Design system', 'Liderazgo UX/UI', 'Angular'],
    cover: '/assets/card-ui-kit-oece.svg',
    images: [],
    caseStudy: {
      intro:
        'Recibí un UI kit con 30 a 40 componentes y lideré su crecimiento hasta 129, con lineamientos y librerías en Angular.',
      note: 'Por confidencialidad, este caso no muestra componentes ni pantallas reales.',
      metrics: [
        { before: 'De 30–40 a', value: '129', label: 'componentes en la librería' },
        { value: '72', label: 'componentes con ficha de uso' },
        { value: '932', label: 'reglas UX' },
        { value: '25', label: 'patrones y flujos de pantalla estándar' },
        { value: '31', label: 'versiones publicadas en seis meses' },
        { value: '289', label: 'pruebas automáticas, todas aprobadas' },
      ],
      metricsNote: 'Cifras de la librería para SEACE, al 31 de diciembre de 2026.',
      client: 'OECE',
      year: 'Setiembre de 2025 a diciembre de 2026',
      role: 'Líder UX/UI transversal y Frontend',
      team: '16 diseñadores UX, además de desarrollo y QA',
      tools: 'Figma, Angular, PrimeNG y Angular Material',
      facts: [
        { label: 'Alcance', value: '26 productos digitales' },
        { label: 'Librería', value: '129 componentes en Angular' },
        { label: 'Lineamientos', value: '932 reglas UX, 13 patrones y 12 flujos de pantalla' },
        { label: 'Accesibilidad', value: 'WCAG 2.2, niveles A y AA, como referencia' },
      ],
      myWork: [
        'Liderar al equipo de diseño',
        'Liderar los lineamientos y la librería',
        'Crear la mayoría de los componentes nuevos, a partir del flujo base general',
        'Administrar el UI kit y sus reglas',
        'Wireframes',
      ],
      teamWork: ['Diseño UX de cada módulo', 'Otros integrantes del equipo también aportaron código, componentes y revisión'],
      problem: [
        'Ya existía un UI kit, pero era básico. Faltaban componentes, así que cada módulo dibujaba lo mismo de una manera diferente. Tampoco había una estructura común ni se habían buscado patrones.',
      ],
      research: [],
      decisions: [
        'Además de sumar componentes, definimos lineamientos UX/UI para que todos los módulos trabajaran con las mismas reglas.',
        {
          title: 'Una sola fuente de reglas',
          text: 'Los lineamientos viven en un solo lugar y los demás proyectos los heredan.',
        },
        {
          title: 'Niveles de avance',
          text: 'Cada componente indica si está cerrado o en definición, y qué le falta.',
        },
        {
          title: 'Seguimiento y versiones',
          text: 'Lo pendiente se registra y cada cambio se comunica al equipo.',
        },
      ],
      guidelines: [
        { title: 'Átomos y moléculas', text: 'Piezas base y sus combinaciones.' },
        { title: 'Patrones', text: 'Soluciones para casos que se repiten.' },
        { title: 'Flujos', text: 'Pasos de cada tarea.' },
        { title: 'Reglas de uso', text: 'Cuándo y cómo usar cada pieza.' },
        { title: 'Tipos de datos', text: 'Cómo se muestra y se ingresa cada dato.' },
        { title: 'UX writing', text: 'Cómo se escriben los textos.' },
      ],
      solution: ['Un mismo camino desde la regla hasta el producto.'],
      steps: [
        { title: 'Lineamientos', text: 'Las reglas comunes.' },
        { title: 'UI kit', text: 'Los componentes diseñados.' },
        { title: 'Librerías Angular', text: 'Los componentes en código.' },
        { title: 'Productos', text: 'El UX de cada módulo los aplica.' },
      ],
      demo: {
        title: '¿Quieres ver un UI kit por dentro?',
        text: 'El de OECE no lo puedo mostrar. Este portafolio tiene el suyo: sigue el mismo método, a menor escala y desde cero.',
        label: 'Ver el UI kit de este portafolio',
        link: '/ui-kit',
      },
      products: [
        {
          title: 'SEACE',
          text: 'El producto por el que entré a OECE.',
          projectSlug: 'seace-4',
        },
        {
          title: 'Observatorio',
          text: '[COMPLETAR: qué es y para quién]',
          badge: 'Diseño principalmente mío',
        },
        {
          title: 'Buscador Público',
          text: '[COMPLETAR: qué es y para quién]',
          badge: 'Diseño principalmente mío',
        },
      ],
      result: [
        'El UI kit pasó de 30–40 a 129 componentes. Publicamos 31 versiones en seis meses. Cada una explicaba qué cambió y cómo actualizar.',
        'Las situaciones que se repetían pantalla tras pantalla ahora tienen una sola forma de resolverse: 13 patrones y 12 flujos con demo.',
        'El sistema sigue madurando: 72 componentes tienen ficha de uso y, de ellas, 10 están cerradas.',
      ],
      accessibility: [
        'Tomamos como referencia WCAG 2.2, niveles A y AA. Los componentes incluyen etiquetas para lector de pantalla, foco visible y uso con teclado.',
      ],
      learnings: [
        {
          title: 'Negociar sin perder el diseño',
          text: 'A veces los usuarios no querían soltar su idea. Aprendí a conversar con ellos hasta encontrar una solución que se adaptara a lo que necesitaban y también funcionara.',
        },
        {
          title: 'Un design system necesita gobernanza',
          text: 'Sumar componentes no basta: hacen falta reglas claras para usarlos, cambiarlos y hacer crecer el sistema con orden.',
        },
      ],
    },
  },
];
