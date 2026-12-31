import { AfterViewInit, Component, ElementRef, Input, OnDestroy, ViewChild, computed, signal } from '@angular/core';
import * as pdfjsLib from 'pdfjs-dist';
import { AppButton } from '../app-button/app-button';
import { fill, language, t } from '../../i18n/i18n';

// Se configura una sola vez, al cargar el módulo, sea cual sea el número de visores montados.
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'assets/pdf.worker.min.mjs',
  document.baseURI,
).toString();

/**
 * Visor de PDF tipo "libro": renderiza una página a cada lado sobre <canvas>,
 * con navegación por doble página, zoom y animación de pase de hoja.
 * Encapsula lo que antes vivía duplicado en HomePage para el portafolio web
 * y el de diseño gráfico.
 */
@Component({
  imports: [AppButton],
  selector: 'app-pdf-viewer',
  templateUrl: './pdf-viewer.html',
  styleUrl: './pdf-viewer.css',
  host: { '[attr.lang]': 'language' },
})
export class PdfViewer implements AfterViewInit, OnDestroy {
  protected readonly language = language;
  protected readonly t = t;
  protected readonly fill = fill;
  /** Ruta del PDF, relativa a la base de la app (p.ej. "assets/Portafolio.pdf"). */
  @Input({ required: true }) src!: string;
  /** Sufijo para los aria-label de las páginas, p.ej. "de diseño gráfico". */
  @Input() label = '';

  @ViewChild('bookEl') private bookEl?: ElementRef<HTMLElement>;
  @ViewChild('leftCanvas') private leftCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('rightCanvas') private rightCanvas?: ElementRef<HTMLCanvasElement>;

  private pdf?: pdfjsLib.PDFDocumentProxy;

  protected readonly pageIndex = signal(0);
  protected readonly pageCount = signal(0);
  protected readonly error = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly isTurning = signal(false);
  protected readonly zoom = signal(1);

  /** Última página a la vista: la portada va sola y el final puede quedar sin pareja. */
  protected readonly lastPage = computed(() => Math.min(this.pageCount(), this.pageIndex() + 1));
  /** Lo que se anuncia al pasar de página. */
  protected readonly position = computed(() => {
    const values = { from: Math.max(1, this.pageIndex()), to: this.lastPage(), total: this.pageCount() };
    if (!values.total) return '';
    return fill(values.from === values.to ? t.portfolios.onePage : t.portfolios.twoPages, values);
  });

  protected pageLabel(page: number) {
    return fill(t.portfolios.page, { page, total: this.pageCount(), name: this.label });
  }

  protected get zoomIsActive() {
    return this.zoom() > 1;
  }

  async ngAfterViewInit() {
    try {
      const url = new URL(this.src, document.baseURI).toString();
      this.pdf = await pdfjsLib.getDocument({ url }).promise;
      this.pageCount.set(this.pdf.numPages);
      await this.renderSpread(0);
    } catch (e) {
      this.error.set(true);
      this.errorMessage.set(e instanceof Error ? e.message : t.portfolios.unknown);
    }
  }

  ngOnDestroy() {
    void this.pdf?.loadingTask.destroy();
  }

  protected async previousSpread() {
    await this.turnTo(Math.max(0, this.pageIndex() - 2), 'backward');
  }

  protected async nextSpread() {
    await this.turnTo(Math.min(this.pageCount(), this.pageIndex() + 2), 'forward');
  }

  protected zoomIn() {
    this.zoom.update((z) => Math.min(1.5, Number((z + 0.1).toFixed(1))));
  }

  protected zoomOut() {
    this.zoom.update((z) => Math.max(1, Number((z - 0.1).toFixed(1))));
  }

  protected resetZoom() {
    this.zoom.set(1);
  }

  private async turnTo(index: number, direction: 'forward' | 'backward') {
    if (this.isTurning() || index === this.pageIndex() || !this.pageCount()) return;
    this.isTurning.set(true);
    const el = this.bookEl?.nativeElement;
    el?.classList.add(`is-turning-${direction}`);
    await new Promise((r) => setTimeout(r, 320));
    this.pageIndex.set(index);
    await this.renderSpread(index);
    await new Promise((r) => setTimeout(r, 320));
    el?.classList.remove(`is-turning-${direction}`);
    this.isTurning.set(false);
  }

  private async renderSpread(startPage: number) {
    await Promise.all([
      this.renderPage(startPage, this.leftCanvas?.nativeElement),
      this.renderPage(startPage + 1, this.rightCanvas?.nativeElement),
    ]);
  }

  private async renderPage(pageNumber: number, canvas?: HTMLCanvasElement) {
    if (!canvas || !this.pdf) return;
    if (pageNumber < 1 || pageNumber > this.pdf.numPages) {
      canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const page = await this.pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: Math.min(2.5, 1200 / page.getViewport({ scale: 1 }).width) });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvas, viewport }).promise;
  }
}
