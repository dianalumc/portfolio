import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Dibujo de la portada del UI kit: NaniLu entre tarjetas que llevan a cada parte. */
@Component({
  imports: [RouterLink],
  selector: 'app-kit-bento',
  templateUrl: './kit-bento.html',
  styleUrl: './kit-bento.css',
})
export class KitBento {}
