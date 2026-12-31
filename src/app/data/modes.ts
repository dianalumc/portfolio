import type { TabItem } from '../components/app-tabs/app-tabs';

/** Lo que muestra la portada: una frase y un dibujo de NaniLu. */
export interface Scene {
  id: 'idle' | 'digital' | 'graphic';
  caption: string;
  illustration: string;
  width: number;
  height: number;
  alt: string;
}

/** Al entrar, antes de elegir una faceta. */
export const idleScene: Scene = {
  id: 'idle',
  caption: 'Elige una faceta y mira qué hago.',
  illustration: '/assets/nani-feliz.webp',
  width: 446,
  height: 460,
  alt: 'NaniLu, la versión ilustrada de Diana Lu, recostada y sonriendo con las manos en la cara',
};

/** Las facetas, en el orden en que se muestran solas. */
export const modes: (Scene & TabItem)[] = [
  {
    id: 'digital',
    label: 'UX/UI & Frontend',
    icon: 'pi pi-code',
    caption: 'Wireframes caóticos convertidos en código con alma.',
    illustration: '/assets/nani-programa.webp',
    width: 721,
    height: 618,
    alt: 'NaniLu, la versión ilustrada de Diana Lu, programa en su laptop entre libros y café',
  },
  {
    id: 'graphic',
    label: 'Diseño gráfico',
    icon: 'pi pi-palette',
    caption: 'Marcas y dibujitos llenos de color y personalidad.',
    illustration: '/assets/nani-dibuja.webp',
    width: 837,
    height: 672,
    alt: 'NaniLu, la versión ilustrada de Diana Lu, ríe con un lápiz en la mano, entre libros y cuadernos',
  },
];
