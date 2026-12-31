import { language, t } from '../../i18n/i18n';
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Skeleton } from '../skeleton/skeleton';
import { Tag } from '../tag/tag';

/**
 * La tarjeta del sitio. Con link es un enlace y sin link es solo vista; con state puede estar
 * en preparación o cargando. Su línea aparece al pasar el puntero.
 */
@Component({
  imports: [NgTemplateOutlet, RouterLink, Skeleton, Tag],
  selector: 'app-card',
  template: `
    @if (link() && state() === 'default') {
      <a class="card" [class.big]="size() === 'medium'" [routerLink]="link()"><ng-container [ngTemplateOutlet]="content" /></a>
    } @else {
      <div
        class="card"
        [class.view]="state() === 'default'"
        [class.pending]="state() === 'pending'"
        [class.big]="size() === 'medium'"
        [appSkeleton]="state() === 'loading'"
      >
        <ng-container [ngTemplateOutlet]="content" />
      </div>
    }

    <ng-template #content>
      @if (logo()) {
        <span class="mark" aria-hidden="true"><span class="logo" [style.mask-image]="'url(' + logo() + ')'"></span></span>
      } @else if (mark()) {
        <span class="mark" aria-hidden="true">{{ mark() }}</span>
      } @else if (icon() && iconPosition() === 'left') {
        <span class="mark" aria-hidden="true"><i [class]="icon()"></i></span>
      }
      <div class="body">
        @if (topIcon() || badge() || state() === 'pending') {
          <div class="top">
            @if (topIcon()) {
              <i [class]="icon()" aria-hidden="true"></i>
            }
            @if (state() === 'pending') {
              <app-tag [attr.lang]="badge() ? null : language" [label]="badge() || t.common.pending" icon="pi pi-clock" />
            } @else if (badge()) {
              <app-tag [label]="badge()" variant="glow" />
            }
          </div>
        }
        @if (kicker()) {
          <p class="kicker">{{ kicker() }}</p>
        }
        <h3 [attr.aria-level]="level()">{{ heading() }}</h3>
        @if (text()) {
          <p>{{ text() }}</p>
        }
      </div>
      @if (arrow()) {
        <i class="pi pi-arrow-right" aria-hidden="true"></i>
      }
    </ng-template>
  `,
  styleUrl: './app-card.css',
})
export class AppCard {
  protected readonly language = language;
  protected readonly t = t;
  readonly heading = input.required<string>();
  readonly text = input('');
  /** Texto chico sobre el título. */
  readonly kicker = input('');
  /** Dato en una etiqueta. En preparación, reemplaza el texto del estado. */
  readonly badge = input('');
  readonly icon = input('');
  /** Sigla de adorno a la izquierda, como "TS". */
  readonly mark = input('');
  /** Logo de un solo color, en vez de la sigla. */
  readonly logo = input('');
  readonly link = input('');
  /** "pending": existe, pero todavía no hay a dónde ir. "loading": su contenido está por llegar. */
  readonly state = input<'default' | 'pending' | 'loading'>('default');
  /** "medium" presenta una sección; "small" es para ideas cortas y filas de cuatro. */
  readonly size = input<'small' | 'medium'>('small');
  readonly iconPosition = input<'top' | 'left'>('top');
  /** Flecha a la derecha, para seguir con otro elemento. */
  readonly arrow = input(false);
  /** Nivel del título: 4 cuando va dentro de un bloque que ya tiene h3. */
  readonly level = input(3);

  protected readonly topIcon = computed(() => this.iconPosition() === 'top' && this.icon());
}
