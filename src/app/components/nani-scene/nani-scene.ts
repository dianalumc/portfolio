import { Component, input } from '@angular/core';
import type { Scene } from '../../data/modes';

/** NaniLu y lo que flota a su alrededor. Cambia de dibujo según la faceta. */
@Component({
  selector: 'app-nani-scene',
  templateUrl: './nani-scene.html',
  styleUrl: './nani-scene.css',
})
export class NaniScene {
  readonly scene = input.required<Scene>();
}
