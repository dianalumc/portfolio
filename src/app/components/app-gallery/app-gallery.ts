import { Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { AppNote } from '../app-note/app-note';
import { AppButton } from '../app-button/app-button';
import { Tag } from '../tag/tag';
import type { ProjectImage } from '../../data/projects';
import { SkeletonImage } from '../skeleton/skeleton';
import { language, t } from '../../i18n/i18n';

/** Imágenes que se amplían a su tamaño real. */
@Component({
  imports: [AppNote, AppButton, Tag, SkeletonImage],
  selector: 'app-gallery',
  templateUrl: './app-gallery.html',
  styleUrl: './app-gallery.css',
})
export class AppGallery {
  protected readonly language = language;
  protected readonly t = t;
  readonly images = input.required<ProjectImage[]>();
  /** Aclaración debajo de la imagen. */
  readonly caption = input('');
  protected readonly enlarged = signal<ProjectImage | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected enlarge(image: ProjectImage) {
    this.enlarged.set(image);
    this.dialog().nativeElement.showModal();
  }
}
