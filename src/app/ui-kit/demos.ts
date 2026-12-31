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

/** Solo lo llevan las piezas que muestran datos o imágenes. */
export const loadingControl: DemoControl = { key: 'loading', label: 'Cargando', value: false };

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
    code: (s) => wrap('app-container', [s['width'] === 'text' && 'width="text"'], '…'),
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
        s['action'] === true ? '<app-button action label="Ver todos" />\n  …' : '…',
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
    code: (s) => `<ul app-grid [columns]="${s['columns']}">\n  <li>…</li>\n</ul>`,
  },
  sidebar: {
    controls: [],
    code: () => '<app-sidebar label="Ficha del proyecto">\n  …\n  <app-project-summary aside />\n</app-sidebar>',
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
  message: '${s['type'] === 'error' ? 'Tu texto sigue aquí. Inténtalo de nuevo.' : 'Gracias por escribirme. Te responderé pronto.'}',${s['duration'] === '4500' ? '' : `\n  duration: ${s['duration']},`}
});`,
  },
  avatar: {
    controls: [{ key: 'caption', label: 'Texto', value: 'Diseñadora e ingeniera' }],
    code: (s) => tag('app-avatar', ['src="/assets/nanilu.webp"', `caption="${s['caption']}"`]),
  },
  'project-summary': {
    controls: [],
    code: () => tag('app-project-summary', ['[facts]="facts"', '[mine]="myWork"', '[team]="teamWork"']),
  },
  gallery: {
    controls: [{ key: 'two', label: 'Dos imágenes', value: true }],
    code: () => tag('app-gallery', ['[images]="project.images"']),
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
          { value: 'zoom-button', label: 'Solo ícono' },
        ],
      },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) =>
      tag('app-button', [
        s['variant'] === 'zoom-button' ? `ariaLabel="${s['label']}"` : `label="${s['label']}"`,
        'icon="pi pi-arrow-right"',
        s['variant'] !== 'solid-button' && `variant="${s['variant']}"`,
        s['disabled'] === true && '[disabled]="true"',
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
        s['icon'] === true && 'icon="pi pi-sparkles"',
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
      tag('app-tabs', ['label="Elige una faceta"', 'panelId="modo"', '[tabs]="modes"', '[(value)]="modeId"']),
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
        '…',
      ),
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
        '[control]="form.controls.email"',
      ]),
  },
  select: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Área' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-select', s, ['placeholder="Elige una opción"', '[options]="options"', '[(value)]="area"']),
  },
  checkbox: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Quiero recibir novedades' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-checkbox', s, ['[(checked)]="accepted"']),
  },
  switch: {
    controls: [
      { key: 'label', label: 'Texto', value: 'Mostrar guías' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-checkbox', s, ['variant="switch"', '[(checked)]="guides"']),
  },
  'radio-group': {
    controls: [
      { key: 'label', label: 'Texto', value: '¿Cómo prefieres que te responda?' },
      { key: 'required', label: 'Obligatorio', value: false },
      { key: 'error', label: 'Con error', value: false },
      { key: 'disabled', label: 'Desactivado', value: false },
    ],
    code: (s) => fieldCode('app-radio-group', s, ['[options]="options"', '[(value)]="channel"']),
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
    ],
    code: () =>
      tag('app-data-table', ['label="Colores"', '[columns]="columns"', '[rows]="rows"']),
  },
  'project-card': {
    controls: [
      {
        key: 'project',
        label: 'Proyecto',
        value: 'planex',
        options: [
          { value: 'planex', label: 'PlanEx' },
          { value: 'muxsalu', label: 'MuxsaLu' },
          { value: 'plastimet', label: 'Plastimet' },
        ],
      },
    ],
    code: () => '<app-project-card [project]="project" />',
  },
  'client-block': {
    controls: [
      { key: 'compact', label: 'Resumen', value: false },
      { key: 'empty', label: 'Sin proyectos', value: false },
      { key: 'metrics', label: 'Con cifras', value: true },
    ],
    code: (s) => tag('app-client-block', ['[client]="client"', s['compact'] === true && '[compact]="true"']),
  },
  divider: { controls: [], code: () => '<app-divider />' },
  header: { controls: [], code: () => '<app-header />' },
  footer: { controls: [], code: () => '<app-footer />' },
  drawer: {
    controls: [],
    code: () => `<app-button label="Abrir panel" (pressed)="drawer.open()" />
<app-drawer #drawer label="Panel de ejemplo">
  …
</app-drawer>`,
  },
  spark: {
    controls: [],
    code: () => '<app-spark />',
  },
  badge: {
    controls: [{ key: 'value', label: 'Cantidad', value: '9' }],
    code: (s) => `<app-badge [value]="${s['value']}" label="${s['value']} proyectos" />`,
  },
  breadcrumbs: {
    controls: [],
    code: () => tag('app-breadcrumbs', ['[items]="crumbs"']),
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
  },
  'do-dont': {
    controls: [{ key: 'list', label: 'Varios ejemplos', value: true }],
    code: () => tag('app-do-dont', ['[dont]="rule.dont"', '[do]="rule.do"']),
  },
  'side-nav': {
    controls: [{ key: 'badge', label: 'Con dato', value: true }],
    code: (s) =>
      tag('app-side-nav', ['heading="Mi sección"', 'headingLink="/mi-seccion"', s['badge'] === true && 'badge="v0.1.0"', '[items]="menu"']),
  },
};
