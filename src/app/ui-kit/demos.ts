export type DemoValue = string | boolean;
export type DemoState = Record<string, DemoValue>;

export interface DemoControl {
  key: string;
  label: string;
  value: DemoValue;
  /** Con opciones es una lista; sin ellas, un texto o un interruptor según el valor. */
  options?: { value: string; label: string }[];
}

interface Demo {
  controls: DemoControl[];
  /** Código que corresponde a lo que se ve en la demo. */
  code: (state: DemoState) => string;
  /** Datos que la clase del ejemplo completo necesita para compilar. */
  members?: (state: DemoState) => string;
  /** Plantilla del ejemplo completo, cuando el código corto no es una plantilla. */
  template?: string;
}

/** Escribe una etiqueta con sus atributos, uno por línea. Omite los vacíos. */
function tag(name: string, attributes: (string | false | '')[]) {
  const lines = attributes.filter(Boolean).map((attribute) => `\n  ${attribute}`);
  return `<${name}${lines.join('')}\n/>`;
}

/** Igual que tag, pero con contenido dentro. */
function wrap(name: string, attributes: (string | false | '')[], content: string) {
  return `<${[name, ...attributes.filter(Boolean)].join(' ')}>\n  ${content}\n</${name}>`;
}

/** Los campos comparten nombre, estados y error. */
function fieldCode(name: string, s: DemoState, extra: string[]) {
  return tag(name, [
    'fieldId="campo"',
    `label="${s['label']}"`,
    ...extra,
    s['required'] === true && '[required]="true"',
    s['error'] === true && 'error="Dice cómo corregirlo."',
    s['disabled'] === true && '[disabled]="true"',
  ]);
}

/** Escribe un dato de la clase: una lista con un elemento por línea. */
function list(name: string, items: string[], type = '') {
  return `protected readonly ${name}${type && `: ${type}`} = [\n${items.map((item) => `  ${item},`).join('\n')}\n];`;
}

const options = (...labels: string[]) =>
  list('options', labels.map((label) => `{ value: '${label.toLowerCase()}', label: '${label}' }`));

/** Solo lo llevan las piezas que muestran datos o imágenes. */
export const loadingControl: DemoControl = { key: 'loading', label: 'Cargando', value: false };

const tabsMembers = (s: DemoState) =>
  `${list('tabs', ["{ id: 'uso', label: 'Uso', icon: 'pi pi-book' }", "{ id: 'codigo', label: 'Código', icon: 'pi pi-code' }", "{ id: 'estilo', label: 'Estilo', icon: 'pi pi-palette' }"].slice(0, Number(s['count'])))}\nprotected readonly active = signal('uso');`;

const stepsMembers = (s: DemoState) =>
  list(
    'steps',
    ['Inventario', 'Tokens', 'Componentes', 'Reglas', 'Pruebas', 'Cambios']
      .slice(0, Number(s['count']))
      .map((title) => `{ title: '${title}', text: 'Qué se hace aquí.' }`),
  );

export const demos: Record<string, Demo> = {
  container: {
    controls: [
      {
        key: 'width',
        label: 'Ancho',
        value: 'wide',
        options: [
          { value: 'wide', label: 'Completo' },
          { value: 'text', label: 'De lectura' },
        ],
      },
    ],
    code: (s) => wrap('app-container', [s['width'] === 'text' && 'width="text"'], '<p>Tu contenido.</p>'),
  },
  section: {
    controls: [
      { key: 'heading', label: 'Título', value: 'Proyectos destacados' },
      { key: 'text', label: 'Con frase', value: true },
      { key: 'action', label: 'Con botón', value: true },
    ],
    code: (s) =>
      wrap(
        'app-section',
        [`heading="${s['heading']}"`, s['text'] === true && 'text="Una frase que la presenta."'],
        s['action'] === true ? '<app-button action label="Ver todos" />\n  <p>Tu contenido.</p>' : '<p>Tu contenido.</p>',
      ),
  },
  grid: {
    controls: [
      {
        key: 'columns',
        label: 'Columnas, como máximo',
        value: '3',
        options: ['1', '2', '3', '4'].map((value) => ({ value, label: value })),
      },
    ],
    code: (s) => `<ul app-grid [columns]="${s['columns']}">\n  <li>Tu contenido</li>\n</ul>`,
  },
  sidebar: {
    controls: [],
    code: () => '<app-sidebar label="Panel de ejemplo">\n  <p>Lo principal, a la izquierda.</p>\n  <p aside>El panel, a la derecha.</p>\n</app-sidebar>',
  },
  hero: {
    controls: [
      { key: 'text', label: 'Frase', value: 'Diseño UX/UI, front-end e ilustración.' },
      { key: 'tag', label: 'Con etiqueta', value: true },
      { key: 'image', label: 'Con foto', value: false },
    ],
    code: (s) =>
      wrap(
        'app-hero',
        ['heading="Hola, soy"', 'end="Diana Lu"', `text="${s['text']}"`, s['tag'] === true && 'tag="Lo mejor de dos mundos"', s['image'] === true && 'image="/assets/card-planex.webp"'],
        '<app-button actions label="Ver proyectos" />' + (s['image'] === true ? '' : '\n  <app-nani-scene media [scene]="scene" />'),
      ),
    members: (s) => (s['image'] === true ? '' : 'protected readonly scene = idleScene;'),
  },
  toast: {
    controls: [
      {
        key: 'type',
        label: 'Tipo',
        value: 'success',
        options: [
          { value: 'success', label: 'Éxito' },
          { value: 'error', label: 'Error' },
        ],
      },
      {
        key: 'duration',
        label: 'Tiempo a la vista',
        value: '4500',
        options: [
          { value: '4500', label: '4,5 segundos' },
          { value: '9000', label: '9 segundos' },
          { value: '0', label: 'Hasta cerrarlo' },
        ],
      },
    ],
    code: (s) => `inject(ToastService).show({
  type: '${s['type']}',
  title: '${s['type'] === 'error' ? 'No se pudo enviar el mensaje' : '¡Mensaje enviado!'}',
  message: '${s['type'] === 'error' ? 'Tu texto sigue aquí. Inténtalo de nuevo.' : 'Gracias por escribirme. Te responderé pronto.'}',${s['duration'] === (s['type'] === 'error' ? '0' : '4500') ? '' : `\n  duration: ${s['duration']},`}
});`,
    // app-toaster dibuja el aviso: va una sola vez, en el componente raíz
    template: '<app-button label="Enviar" (pressed)="send()" />\n<app-toaster />',
    members: (s) =>
      `private readonly toast = inject(ToastService);\n\nprotected send() {\n  ${demos['toast'].code(s).replace('inject(ToastService)', 'this.toast').replaceAll('\n', '\n  ')}\n}`,
  },
  avatar: {
    controls: [{ key: 'caption', label: 'Texto', value: 'Diseñadora e ingeniera' }],
    code: (s) => tag('app-avatar', ['src="/assets/nanilu.webp"', `caption="${s['caption']}"`]),
  },
  'project-summary': {
    controls: [],
    code: () => tag('app-project-summary', ['[facts]="facts"', '[mine]="myWork"', '[team]="teamWork"']),
    members: () =>
      [
        list('facts', ["{ label: 'Cliente', value: 'Nombre del cliente' }", "{ label: 'Año', value: '2026' }"]),
        "protected readonly myWork = ['Una tarea mía'];",
        "protected readonly teamWork = ['Una tarea del equipo'];",
      ].join('\n'),
  },
  gallery: {
    controls: [{ key: 'two', label: 'Dos imágenes', value: true }],
    code: () => tag('app-gallery', ['[images]="images"']),
    members: (s) =>
      list(
        'images',
        [
          "{ src: '/assets/imagen-1.webp', alt: 'Qué muestra la imagen', width: 1400, height: 900 }",
          "{ src: '/assets/imagen-2.webp', alt: 'Qué muestra la imagen', width: 1400, height: 900 }",
        ].slice(0, s['two'] === true ? 2 : 1),
      ),
  },
  button: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Ver proyectos' },
      {
        key: 'variant',
        label: 'Variante',
        value: 'solid-button',
        options: [
          { value: 'solid-button', label: 'Lavanda' },
          { value: 'outline-button', label: 'Secundario' },
          { value: 'icon-button', label: 'Solo ícono' },
        ],
      },
      { key: 'disabled', label: 'Desactivado', value: false },
      { key: 'busy', label: 'En curso', value: false },
    ],
    code: (s) =>
      tag('app-button', [
        s['variant'] === 'icon-button' ? `ariaLabel="${s['label']}"` : `label="${s['label']}"`,
        'icon="pi pi-arrow-right"',
        s['variant'] !== 'solid-button' && `variant="${s['variant']}"`,
        s['disabled'] === true && '[disabled]="true"',
        s['busy'] === true && '[loading]="true"',
      ]),
  },
  tag: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Diseño UX/UI' },
      {
        key: 'variant',
        label: 'Variante',
        value: 'line',
        options: [
          { value: 'line', label: 'Línea' },
          { value: 'glow', label: 'Con brillo' },
          { value: 'solid', label: 'Sobre imagen' },
          { value: 'dashed', label: 'Punteada' },
          { value: 'soft', label: 'Lila suave' },
          { value: 'brand', label: 'Lila' },
        ],
      },
      { key: 'icon', label: 'Con ícono', value: false },
    ],
    code: (s) =>
      tag('app-tag', [
        `label="${s['label']}"`,
        s['variant'] !== 'line' && `variant="${s['variant']}"`,
        s['icon'] === true && 'icon="pi pi-desktop"',
      ]),
  },
  stamp: {
    controls: [
      {
        key: 'size',
        label: 'Tamaño',
        value: 'medium',
        options: [
          { value: 'medium', label: 'Mediano' },
          { value: 'large', label: 'Grande' },
        ],
      },
    ],
    code: (s) => (s['size'] === 'large' ? '<app-stamp size="large" />' : '<app-stamp />'),
  },
  tabs: {
    controls: [
      {
        key: 'count',
        label: 'Cantidad de pestañas',
        value: '3',
        options: ['2', '3'].map((value) => ({ value, label: value })),
      },
    ],
    code: () =>
      tag('app-tabs', ['label="Información de la pieza"', 'panelId="panel"', '[tabs]="tabs"', '[(value)]="active"']) +
      '\n<p id="panel" role="tabpanel" tabindex="0" [attr.aria-labelledby]="\'panel-\' + active()">Contenido de la pestaña.</p>',
    members: tabsMembers,
  },
  'tab-panel': {
    controls: [
      { key: 'heading', label: 'Título', value: 'Mis portafolios' },
      {
        key: 'count',
        label: 'Cantidad de pestañas',
        value: '2',
        options: ['2', '3'].map((value) => ({ value, label: value })),
      },
    ],
    code: (s) =>
      wrap(
        'app-tab-panel',
        [`heading="${s['heading']}"`, 'label="Elegir portafolio"', 'panelId="portafolio"', '[tabs]="tabs"', '[(value)]="active"'],
        '<p>Contenido de la pestaña.</p>',
      ),
    members: tabsMembers,
  },
  'pdf-viewer': {
    controls: [],
    code: () => tag('app-pdf-viewer', ['src="/assets/Portafolio-Web.pdf"', 'label="web"']),
  },
  'filter-chips': {
    controls: [
      { key: 'icons', label: 'Con íconos', value: true },
      { key: 'count', label: 'Con contador', value: true },
    ],
    code: () => tag('app-filter-chips', ['label="Filtrar proyectos por categoría"', '[items]="filters"']),
    members: (s) =>
      list(
        'filters',
        [
          ['Todos', '/proyectos', 'check', 9],
          ['Frontend', '/proyectos/frontend', 'code', 5],
        ].map(
          ([label, link, icon, count]) =>
            `{ label: '${label}', link: '${link}'${s['icons'] === true ? `, icon: 'pi pi-${icon}'` : ''}${s['count'] === true ? `, count: { value: ${count}, label: '${count} proyectos' }` : ''} }`,
        ),
      ),
  },
  'page-header': {
    controls: [
      { key: 'heading', label: 'Título', value: 'Proyectos' },
      { key: 'text', label: 'Con frase', value: true },
    ],
    code: (s) =>
      tag('app-page-header', [
        `heading="${s['heading']}"`,
        s['text'] === true && 'text="Diseño y código creados con lógica y corazón."',
      ]),
  },
  banner: {
    controls: [
      { key: 'heading', label: 'Título', value: 'Hablemos de tu proyecto' },
      { key: 'media', label: 'Con sello', value: true },
      { key: 'wide', label: 'A todo el ancho', value: true },
    ],
    code: (s) =>
      `<app-banner${s['wide'] === true ? ' [wide]="true"' : ''} heading="${s['heading']}" headingId="titulo-contacto">${s['media'] === true ? '\n  <app-stamp media />' : ''}
  <p>Cuéntame un poco más.</p>
  <app-button label="Escríbeme" icon="pi pi-send" link="/contacto" />
</app-banner>`,
  },
  'text-field': {
    controls: [
      { key: 'label', label: 'Etiqueta', value: 'Correo' },
      { key: 'error', label: 'Con error', value: true },
      { key: 'required', label: 'Obligatorio', value: true },
      { key: 'multiline', label: 'Texto largo', value: false },
    ],
    code: (s) =>
      tag('app-text-field', [
        'fieldId="email"',
        `label="${s['label']}"`,
        s['required'] !== true && '[required]="false"',
        s['multiline'] !== true && 'type="email"',
        s['multiline'] === true && '[multiline]="true"',
        'error="Usa el formato nombre@correo.com."',
        '[control]="email"',
      ]),
    members: () => "protected readonly email = new FormControl('', {\n  nonNullable: true,\n  validators: [Validators.required, Validators.email],\n});",
  },
  select: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Área' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-select', s, ['placeholder="Elige una opción"', '[options]="options"', '[(value)]="area"']),
    members: () => `${options('Diseño', 'Frontend')}\nprotected readonly area = signal('');`,
  },
  checkbox: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Quiero recibir novedades' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-checkbox', s, ['[(checked)]="accepted"']),
    members: () => 'protected readonly accepted = signal(false);',
  },
  switch: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Mostrar guías' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-checkbox', s, ['variant="switch"', '[(checked)]="guides"']),
    members: () => 'protected readonly guides = signal(true);',
  },
  'radio-group': {
    controls: [
      { key: 'label', label: 'Texto', value: '¿Cómo prefieres que te responda?' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-radio-group', s, ['[options]="options"', '[(value)]="channel"']),
    members: () => `${options('Correo', 'Llamada')}\nprotected readonly channel = signal('correo');`,
  },
  stats: {
    controls: [
      {
        key: 'variant',
        label: 'Variante',
        value: 'cards',
        options: [
          { value: 'cards', label: 'Tarjetas' },
          { value: 'inline', label: 'En línea' },
        ],
      },
    ],
    code: (s) =>
      tag('app-stats', ['[metrics]="metrics"', s['variant'] === 'inline' && 'variant="inline"']),
    members: () => list('metrics', ["{ value: '12', label: 'componentes' }", "{ value: '3', label: 'colores' }"]),
  },
  stepper: {
    controls: [
      {
        key: 'count',
        label: 'Cantidad de pasos',
        value: '4',
        options: ['2', '3', '4'].map((value) => ({ value, label: value })),
      },
    ],
    code: () => '<app-stepper [steps]="steps" />',
    members: stepsMembers,
  },
  'vertical-stepper': {
    controls: [
      {
        key: 'count',
        label: 'Cantidad de pasos',
        value: '5',
        options: ['3', '4', '5', '6'].map((value) => ({ value, label: value })),
      },
      {
        key: 'current',
        label: 'Paso actual',
        value: '3',
        options: [
          { value: '0', label: 'Sin avance' },
          ...['1', '2', '3'].map((value) => ({ value, label: value })),
        ],
      },
    ],
    code: (s) =>
      tag('app-stepper', [
        '[steps]="steps"',
        'orientation="vertical"',
        s['current'] !== '0' && `[current]="${s['current']}"`,
      ]),
    members: stepsMembers,
  },
  card: {
    controls: [
      {
        key: 'kind',
        label: 'Estado',
        value: 'link',
        options: [
          { value: 'link', label: 'Enlace' },
          { value: 'view', label: 'Solo vista' },
          { value: 'pending', label: 'En preparación' },
          { value: 'loading', label: 'Cargando' },
        ],
      },
      {
        key: 'size',
        label: 'Tamaño',
        value: 'medium',
        options: [
          { value: 'medium', label: 'Mediano' },
          { value: 'small', label: 'Chico' },
        ],
      },
      {
        key: 'iconPosition',
        label: 'Lugar del ícono',
        value: 'top',
        options: [
          { value: 'top', label: 'Arriba' },
          { value: 'left', label: 'A la izquierda' },
        ],
      },
      { key: 'heading', label: 'Título', value: 'Frontend' },
      { key: 'icon', label: 'Con ícono', value: true },
      { key: 'badge', label: 'Con dato', value: true },
      { key: 'kicker', label: 'Con texto chico', value: false },
      { key: 'mark', label: 'Con sigla', value: false },
      { key: 'arrow', label: 'Con flecha', value: false },
    ],
    code: (s) =>
      tag('app-card', [
        `heading="${s['heading']}"`,
        'text="Una frase corta que la explica."',
        s['icon'] === true && 'icon="pi pi-code"',
        s['badge'] === true && 'badge="3 proyectos"',
        s['kicker'] === true && 'kicker="Texto chico"',
        s['mark'] === true && 'mark="TS"',
        s['arrow'] === true && '[arrow]="true"',
        s['size'] === 'medium' && 'size="medium"',
        s['icon'] === true && s['iconPosition'] === 'left' && 'iconPosition="left"',
        s['kind'] === 'link' && 'link="/proyectos"',
        (s['kind'] === 'pending' || s['kind'] === 'loading') && `state="${s['kind']}"`,
      ]),
  },
  'data-table': {
    controls: [
      {
        key: 'count',
        label: 'Cantidad de filas',
        value: '3',
        options: ['2', '3', '4'].map((value) => ({ value, label: value })),
      },
      { key: 'cards', label: 'Tarjetas en celular', value: false },
    ],
    code: (s) =>
      tag('app-data-table', ['label="Colores"', '[columns]="columns"', '[rows]="rows"', s['cards'] === true && '[cards]="true"']),
    members: (s) =>
      [
        list('columns', ["{ key: 'name', label: 'Color' }", "{ key: 'token', label: 'Token', kind: 'code' }"], 'TableColumn[]'),
        list(
          'rows',
          [['Tinta', 'ink'], ['Lavanda', 'lavender'], ['Lima', 'lime'], ['Error', 'error']]
            .slice(0, Number(s['count']))
            .map(([name, token]) => `{ name: '${name}', token: '--${token}' }`),
        ),
      ].join('\n'),
  },
  'project-card': {
    controls: [
      {
        key: 'project',
        label: 'Proyecto',
        value: 'planex',
        options: [
          { value: 'planex', label: 'PlanEx' },
          { value: 'plastimet', label: 'Plastimet' },
          { value: 'plastimet', label: 'Plastimet' },
        ],
      },
      { key: 'compact', label: 'Lila, dentro de Client block', value: false },
    ],
    code: (s) => (s['compact'] === true ? '<app-project-card [project]="project" [compact]="true" />' : '<app-project-card [project]="project" />'),
    members: (s) => `protected readonly project = findProject('${s['project']}')!;`,
  },
  'client-block': {
    controls: [
      { key: 'compact', label: 'Resumen', value: false },
      { key: 'empty', label: 'Sin proyectos', value: false },
      { key: 'metrics', label: 'Con cifras', value: true },
    ],
    code: (s) => tag('app-client-block', ['[client]="client"', s['compact'] === true && '[compact]="true"']),
    members: (s) => `protected readonly client: Client = {
  slug: 'mi-entidad',
  name: 'Nombre de la entidad',
  headline: 'Una frase que resume el trabajo',
  text: 'Contexto en una sola línea.',${s['metrics'] === true ? "\n  metrics: [{ value: '12', label: 'componentes' }]," : ''}
  projectSlugs: [${s['empty'] === true ? '' : "'planex', 'claridad'"}],
};`,
  },
  divider: { controls: [], code: () => '<app-divider />' },
  header: { controls: [], code: () => '<app-header />' },
  footer: { controls: [], code: () => '<app-footer />' },
  drawer: {
    controls: [],
    code: () => `<app-button label="Abrir panel" (pressed)="drawer.open()" />
<app-drawer #drawer label="Panel de ejemplo">
  <p>Tu contenido.</p>
</app-drawer>`,
  },
  spark: {
    controls: [],
    code: () => '<app-spark />',
  },
  note: {
    controls: [
      { key: 'text', label: 'Texto', value: 'Ilustración del concepto.' },
      { key: 'icon', label: 'Con ícono', value: false },
    ],
    code: (s) => tag('app-note', [`text="${s['text']}"`, s['icon'] === true && 'icon="pi pi-info-circle"']),
  },
  badge: {
    controls: [{ key: 'value', label: 'Cantidad', value: '9' }],
    code: (s) => `<app-badge [value]="${Number(s['value']) || 0}" label="${s['value']} proyectos" />`,
  },
  fab: {
    controls: [
      { key: 'label', label: 'Nombre', value: 'WhatsApp' },
      { key: 'link', label: 'Es un enlace', value: true },
    ],
    code: (s) =>
      tag('app-fab', [`label="${s['label']}"`, 'icon="pi pi-whatsapp"', s['link'] === true ? 'href="https://wa.me/51000000000"' : '(pressed)="count = count + 1"']),
    members: (s) => (s['link'] === true ? '' : 'protected count = 0;'),
  },
  'accessibility-menu': { controls: [], code: () => '<app-accessibility-menu />' },
  'layer-stack': {
    controls: [{ key: 'accent', label: 'Resaltar la última', value: true }],
    code: () => tag('app-layer-stack', ['label="Capas de la entrega"', '[layers]="layers"']),
    members: (s) =>
      list('layers', [
        "{ title: 'Diseño', text: 'Cómo se ve la pieza.' }",
        "{ title: 'Reglas', text: 'Cuándo usarla y cuándo no.' }",
        `{ title: 'Código', text: 'La pieza lista para usar.'${s['accent'] === true ? ', accent: true' : ''} }`,
      ]),
  },
  breadcrumbs: {
    controls: [],
    code: () => tag('app-breadcrumbs', ['[items]="crumbs"']),
    members: () => list('crumbs', ["{ label: 'Inicio', link: '/' }", "{ label: 'Proyectos', link: '/proyectos' }", "{ label: 'Nombre del proyecto' }"]),
  },
  heading: {
    controls: [
      { key: 'start', label: 'Inicio con franjita (solo título)', value: 'Claridad:' },
      { key: 'text', label: 'Texto', value: 'la misma información' },
      { key: 'end', label: 'Final con franjita (solo título)', value: '' },
      {
        key: 'size',
        label: 'Nivel',
        value: 'title',
        options: [
          { value: 'title', label: 'Título' },
          { value: 'subtitle', label: 'Subtítulo' },
          { value: 'small', label: 'Subtítulo chico' },
        ],
      },
    ],
    code: (s) => {
      const level = { title: 'h1', subtitle: 'h2', small: 'h3' }[String(s['size'])];
      const marks = s['size'] === 'title' ? ['start', 'end'].filter((key) => s[key]).map((key) => ` ${key}="${s[key]}"`).join('') : '';
      return `<${level} app-heading size="${s['size']}"${marks}>${s['text']}</${level}>`;
    },
  },
  'nav-item': {
    controls: [
      { key: 'expandable', label: 'Se despliega', value: true },
      { key: 'note', label: 'Con aclaración', value: false },
    ],
    code: (s) =>
      s['expandable'] === true
        ? wrap('app-nav-item', ['label="Componentes"', 'link="/ui-kit/componentes"', '[expandable]="true"', '[(open)]="open"'], '<app-nav-item size="small" label="Átomos" [expandable]="true">\n    <app-nav-item size="small" label="Button" link="/ui-kit/componentes/button" />\n  </app-nav-item>')
        : tag('app-nav-item', ['label="Componentes"', 'link="/ui-kit/componentes"', s['note'] === true && 'note="Solo tú"']),
    members: (s) => (s['expandable'] === true ? 'protected readonly open = signal(true);' : ''),
  },
  'do-dont': {
    controls: [{ key: 'list', label: 'Varios ejemplos', value: true }],
    code: () => tag('app-do-dont', ['[dont]="avoid"', '[do]="prefer"']),
    members: (s) =>
      s['list'] === true
        ? "protected readonly avoid = ['Aceptar', 'Clic aquí'];\nprotected readonly prefer = ['Enviar mensaje', 'Ver todos los proyectos'];"
        : "protected readonly avoid = ['Aceptar'];\nprotected readonly prefer = ['Enviar mensaje'];",
  },
  'side-nav': {
    controls: [{ key: 'badge', label: 'Con dato', value: true }],
    code: (s) =>
      tag('app-side-nav', ['heading="Mi sección"', 'headingLink="/mi-seccion"', s['badge'] === true && 'badge="v0.1.0"', '[items]="menu"']),
    members: () =>
      list(
        'menu',
        [
          "{ label: 'Fundamentos', link: '/fundamentos' }",
          "{ label: 'Componentes', link: '/componentes', groups: [{ title: 'Átomos', items: [{ label: 'Button', link: '/componentes/button' }] }] }",
        ],
        'SideNavItem[]',
      ),
  },
};
