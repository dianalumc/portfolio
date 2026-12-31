import { Component, input } from '@angular/core';

export type TagVariant = 'line' | 'glow' | 'solid' | 'dashed' | 'soft' | 'brand';

@Component({
  selector: 'app-tag',
  templateUrl: './tag.html',
  styleUrl: './tag.css',
})
export class Tag {
  readonly label = input.required<string>();
  /** "glow" para un dato que resalta; "glow" para el dato que abre una página; "solid" sobre una imagen; "dashed", "soft" y "brand" para distinguir niveles. */
  readonly variant = input<TagVariant>('line');
  readonly icon = input('');
}
