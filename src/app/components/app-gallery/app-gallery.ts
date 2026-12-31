import { Component, ElementRef, input, signal, viewChild } from '@angular/core';
import type { ProjectImage } from '../../data/projects';
import { SkeletonImage } from '../skeleton/skeleton';

/** Imágenes que se amplían a su tamaño real. */
@Component({
  imports: [SkeletonImage],
  selector: 'app-gallery',
  templateUrl: './app-gallery.html',
  styleUrl: './app-gallery.css',
})
export class AppGallery {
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
