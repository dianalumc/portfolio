import { Component, input } from '@angular/core';
import type { Scene } from '../../data/modes';
import { t } from '../../i18n/i18n';

/** NaniLu y lo que flota a su alrededor. Cambia de dibujo según la faceta. */
@Component({
  selector: 'app-nani-scene',
  templateUrl: './nani-scene.html',
  styleUrl: './nani-scene.css',
})
export class NaniScene {
  protected readonly t = t;
  readonly scene = input.required<Scene>();
}
