import {
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { AppHeading } from '../components/app-heading/app-heading';
import { AppButton } from '../components/app-button/app-button';
import { TextField } from '../components/text-field/text-field';
import { AppTabs } from '../components/app-tabs/app-tabs';
import { Checkbox } from '../components/checkbox/checkbox';
import { Select } from '../components/select/select';
import { demos, DemoState, DemoValue, loadingControl } from './demos';
import { fullExample } from './example';
import { highlight } from './highlight';
import { findRule, isResponsive } from './rules';

/**
 * Demo interactiva: controles, vista previa y el código que le corresponde.
 * La vista previa es un iframe para que cada tamaño use los puntos de quiebre reales.
 */
@Component({
  imports: [AppButton, TextField, AppHeading, AppTabs, Checkbox, Select],
  selector: 'app-component-demo',
  templateUrl: './component-demo.html',
  styleUrl: './component-demo.css',
})
export class ComponentDemo {
  readonly componentId = input.required<string>();

  private readonly sanitizer = inject(DomSanitizer);
  private readonly preview = viewChild<ElementRef<HTMLIFrameElement>>('preview');
  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');

  protected readonly demo = computed(() => demos[this.componentId()]);
  protected readonly name = computed(() => findRule(this.componentId())?.name);
  protected readonly controls = computed(() => {
    const { controls } = this.demo();
    return findRule(this.componentId())?.skeleton?.startsWith('[') ? [...controls, loadingControl] : controls;
  });
  protected readonly state = linkedSignal<DemoState>(() =>
    Object.fromEntries(this.controls().map(({ key, value }) => [key, value])),
  );
  /** Un campo por cada opción que se escribe. */
  protected readonly fields = computed(() =>
    Object.fromEntries(this.controls().map(({ key, value }) => [key, new FormControl(String(value), { nonNullable: true })])),
  );
  /** Un ejemplo completo compila tal cual; lo esencial es solo la etiqueta. */
  protected readonly views = [
    { id: 'completo', label: 'Completo' },
    { id: 'esencial', label: 'Esencial' },
  ];
  protected readonly view = signal('completo');
  protected readonly code = computed(() => {
    const { code, members, template } = this.demo();
    // Lo que se escribe en un control no debe romper la plantilla
    const state = Object.fromEntries(
      Object.entries(this.state()).map(([key, value]) => [
        key,
        typeof value === 'string' ? value.replace(/[{}]/g, '').replace(/[&"<@]/g, (sign) => `&#${sign.charCodeAt(0)};`) : value,
      ]),
    );
    const loading = state[loadingControl.key] === true;
    const short = loading ? code(state).replace(/^<[\w-]+/, '$& [appSkeleton]="loading"') : code(state);
    if (this.view() === 'esencial') return short;
    const data = [members?.(state), loading && 'protected readonly loading = true;'].filter(Boolean).join('\n');
    return fullExample(template ?? short, data);
  });
  protected readonly parts = computed(() => highlight(this.code()));
  protected readonly copied = signal('');

  /** Solo lo que se adapta muestra los tamaños de pantalla. */
  protected readonly responsive = computed(() => isResponsive(findRule(this.componentId())));
  protected readonly devices = [
    { id: 'desktop', label: 'Desktop', icon: 'pi pi-desktop', width: 1040 },
    { id: 'tablet', label: 'Tablet', icon: 'pi pi-tablet', width: 768 },
    { id: 'mobile', label: 'Mobile', icon: 'pi pi-mobile', width: 375 },
  ];
  protected readonly device = signal(innerWidth <= 700 ? 'mobile' : 'desktop');
  private readonly available = signal(1040);
  protected readonly height = signal(260);
  protected readonly width = computed(() => {
    if (!this.responsive()) return this.available();
    const { id, width } = this.devices.find((item) => item.id === this.device())!;
    // En un celular real se usa su propio ancho, sin reducir
    return id === 'mobile' ? Math.min(width, this.available()) : width;
  });
  protected readonly scale = computed(() => Math.min(1, this.available() / this.width()));
  // Seguro: el id ya pasó por findRule en la ruta
  protected readonly previewUrl = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `/ui-kit/vista/${encodeURIComponent(this.componentId())}`,
    ),
  );

  constructor() {
    const onMessage = ({ source, origin, data }: MessageEvent) => {
      if (origin !== location.origin || source !== this.preview()?.nativeElement.contentWindow) return;
      if (data?.type === 'listo') this.send(this.state());
      if (data?.type === 'alto') this.height.set(data.height);
    };
    addEventListener('message', onMessage);
    const observer = new ResizeObserver(([entry]) => this.available.set(Math.floor(entry.contentRect.width)));
    effect((onCleanup) => {
      const element = this.viewport().nativeElement;
      observer.observe(element);
      onCleanup(() => observer.unobserve(element));
    });
    effect(() => this.send(this.state()));
    inject(DestroyRef).onDestroy(() => {
      removeEventListener('message', onMessage);
      observer.disconnect();
    });
  }

  private send(state: DemoState) {
    this.preview()?.nativeElement.contentWindow?.postMessage({ type: 'estado', state }, location.origin);
  }

  protected set(key: string, value: DemoValue) {
    this.state.update((state) => ({ ...state, [key]: value }));
    this.copied.set('');
  }

  protected isText(value: DemoValue) {
    return typeof value === 'string';
  }

  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.code());
      this.copied.set('Código copiado.');
    } catch {
      this.copied.set('No se pudo copiar. Selecciona el código y cópialo a mano.');
    }
  }
}
