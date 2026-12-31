import type { TabItem } from '../components/app-tabs/app-tabs';
import { t } from '../i18n/i18n';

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
  ...t.scenes.idle,
  illustration: '/assets/nani-feliz.webp',
  width: 446,
  height: 460,
};

/** Las facetas, en el orden en que se muestran solas. */
export const modes: (Scene & TabItem)[] = [
  {
    id: 'digital',
    ...t.scenes.digital,
    icon: 'pi pi-code',
    illustration: '/assets/nani-programa.webp',
    width: 721,
    height: 618,
  },
  {
    id: 'graphic',
    ...t.scenes.graphic,
    icon: 'pi pi-palette',
    illustration: '/assets/nani-dibuja.webp',
    width: 837,
    height: 672,
  },
];
