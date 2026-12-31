import { Component, input, output } from '@angular/core';
import { AppButton } from '../app-button/app-button';
import { AppBreadcrumbs, Crumb } from '../app-breadcrumbs/app-breadcrumbs';
import { AppHeading } from '../app-heading/app-heading';
import { Tag } from '../tag/tag';
import { SkeletonImage } from '../skeleton/skeleton';

/**
 * Portada a todo el ancho. Dentro van: el contenido, [actions] (botones), [media] (dibujo) y [after].
 */
@Component({
  imports: [AppBreadcrumbs, AppButton, AppHeading, Tag, SkeletonImage],
  selector: 'app-hero',
  template: `
    <section class="hero" aria-labelledby="titulo-portada">
      <div class="shell inside" [class.full]="full()">
        @if (crumbs().length) {
          <app-breadcrumbs class="crumbs" [items]="crumbs()" />
        }
        <div class="copy">
          @if (tag()) {
            <app-tag variant="glow" [icon]="tagIcon()" [label]="tag()" />
          }
          <h1 app-heading size="title" id="titulo-portada" [start]="start()" [end]="end()" [class.long]="start().length + heading().length > 40">{{ heading() }}</h1>
          <p class="lead">{{ text() }}</p>
          @if (tags().length) {
            <div class="tags">
              @for (item of tags(); track item) {
                <app-tag [label]="item" />
              }
            </div>
          }
          @if (note()) {
            <p class="note"><i class="pi pi-lock" aria-hidden="true"></i>{{ note() }}</p>
          }
          <ng-content />
          <div class="actions"><ng-content select="[actions]" /></div>
        </div>
        <div class="media">
          @if (image()) {
            <img appSkeletonImage [src]="image()" alt="" width="800" height="500" />
          }
          <ng-content select="[media]" />
        </div>
        <div class="after"><ng-content select="[after]" /></div>
        @if (nextLabel()) {
          <app-button
            class="more"
            [ariaLabel]="nextLabel()"
            icon="pi pi-chevron-down"
            variant="zoom-button"
            (pressed)="next.emit()"
          />
        }
      </div>
    </section>
  `,
  styleUrl: './app-hero.css',
})
export class AppHero {
  readonly heading = input.required<string>();
  /** Inicio y final del título, con la franjita lila. Sin ellos, la lleva todo el título. */
  readonly start = input('');
  readonly end = input('');
  readonly text = input.required<string>();
  readonly tag = input('');
  readonly tagIcon = input('');
  readonly tags = input<string[]>([]);
  /** Aviso corto con candado. */
  readonly note = input('');
  /** Imagen de adorno; para un dibujo propio, usa [media]. */
  readonly image = input('');
  /** Dónde está la página. Con ella, se puede volver. */
  readonly crumbs = input<Crumb[]>([]);
  /** Ocupa toda la pantalla al entrar. */
  readonly full = input(false);
  /** Nombre del botón que baja a la siguiente sección; vacío, no se muestra. */
  readonly nextLabel = input('');
  readonly next = output<void>();
}
