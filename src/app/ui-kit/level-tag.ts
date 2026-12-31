import { Component, computed, input } from '@angular/core';
import { Tag } from '../components/tag/tag';

export const levels = {
  Layout: { variant: 'dashed', icon: 'pi pi-objects-column' },
  Átomo: { variant: 'line', icon: 'pi pi-circle-fill' },
  Molécula: { variant: 'soft', icon: 'pi pi-share-alt' },
  Organismo: { variant: 'brand', icon: 'pi pi-box' },
} as const;

export type Level = keyof typeof levels;

/** Dice de qué nivel es una pieza. Cada nivel tiene su ícono y su relleno. */
@Component({
  imports: [Tag],
  selector: 'app-level-tag',
  template: `<app-tag [label]="level()" [variant]="look().variant" [icon]="look().icon" />`,
})
export class LevelTag {
  readonly level = input.required<Level>();
  protected readonly look = computed(() => levels[this.level()]);
}
