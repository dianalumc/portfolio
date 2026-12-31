import { Component, computed, signal } from '@angular/core';
import { Tag } from '../../components/tag/tag';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DataTable } from '../../components/data-table/data-table';
import { findRule } from '../rules';

interface PrivateStatus {
  components: { id: string; level: string; missing: string[] }[];
  items: { id: number; text: string; where: string; status: string; version?: string }[];
}

/**
 * Página privada: su ruta solo existe en desarrollo y sus datos están en
 * public/privado/estado.json, que git ignora.
 */
@Component({
  imports: [AppHeading, Tag, DataTable],
  selector: 'app-status-page',
  styleUrl: './page.css',
  template: `
    <app-tag variant="brand" icon="pi pi-lock" label="Solo en tu computadora" />
    <h1 app-heading size="title">Estado</h1>
    <p class="lead">Qué tan avanzado está cada componente y qué falta decidir.</p>
    @if (failed()) {
      <p role="alert">No se encontró public/privado/estado.json en esta computadora.</p>
    }
    @if (status()) {
      <section>
        <h2 app-heading>Avance por componente</h2>
        <app-data-table label="Avance por componente" [columns]="levelColumns" [rows]="levelRows()" />
      </section>
      <section>
        <h2 app-heading>Pendientes</h2>
        <app-data-table label="Pendientes" [columns]="itemColumns" [rows]="itemRows('pendiente')" />
      </section>
      <section>
        <h2 app-heading>Resueltos</h2>
        <app-data-table label="Resueltos" [columns]="itemColumns" [rows]="itemRows('hecho')" />
      </section>
    }
  `,
})
export class StatusPage {
  protected readonly status = signal<PrivateStatus | null>(null);
  protected readonly failed = signal(false);
  protected readonly levelColumns = [
    { key: 'name', label: 'Componente' },
    { key: 'level', label: 'Nivel', kind: 'pill' as const },
    { key: 'missing', label: 'Qué falta' },
  ];
  protected readonly itemColumns = [
    { key: 'id', label: 'N.º' },
    { key: 'where', label: 'Dónde' },
    { key: 'text', label: 'Detalle' },
  ];
  protected readonly levelRows = computed(() =>
    (this.status()?.components ?? []).map(({ id, level, missing }) => ({
      name: { text: findRule(id)?.name ?? id, link: `/ui-kit/componentes/${id}` },
      level,
      missing: missing.join('. '),
    })),
  );

  constructor() {
    this.load();
  }

  protected itemRows(status: string) {
    return (this.status()?.items ?? [])
      .filter((item) => item.status === status)
      .map(({ id, where, text }) => ({ id: `#${id}`, where, text }));
  }

  private async load() {
    try {
      const response = await fetch('/privado/estado.json');
      if (!response.ok) throw new Error(response.statusText);
      this.status.set(await response.json());
    } catch {
      this.failed.set(true);
    }
  }
}
