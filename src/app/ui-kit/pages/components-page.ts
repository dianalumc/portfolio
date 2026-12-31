import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppHeading } from '../../components/app-heading/app-heading';
import { AppGrid } from '../../components/app-grid/app-grid';
import { DataTable, TableRow } from '../../components/data-table/data-table';
import { Level, LevelTag, levels } from '../level-tag';
import { componentRules, isResponsive } from '../rules';

@Component({
  imports: [RouterLink, AppHeading, AppGrid, DataTable, LevelTag],
  selector: 'app-components-page',
  styleUrl: './page.css',
  template: `
    <h1 app-heading size="title">Componentes</h1>
    <p class="lead">{{ rows.length }} piezas, de la más simple a la más completa. Entra a una para ver su playground, sus reglas y su código. Las piezas propias de la marca están en <a class="link" routerLink="/ui-kit/marca">Branding</a>.</p>
    <section>
      <h2 app-heading>Cómo leer los niveles</h2>
      <ul app-grid [columns]="4">
        @for (group of groups; track group.level) {
          <li>
            <app-level-tag [level]="group.level" />
            <p>{{ group.text }}</p>
          </li>
        }
      </ul>
    </section>
    <section>
      <h2 app-heading>Todos los componentes</h2>
      <app-data-table label="Componentes" [columns]="columns" [rows]="rows" />
    </section>
  `,
})
export class ComponentsPage {
  protected readonly groups: { level: Level; text: string }[] = [
    { level: 'Átomo', text: 'La pieza más chica. Si la divides, deja de servir.' },
    { level: 'Molécula', text: 'Pocos elementos juntos que cumplen una sola función.' },
    { level: 'Organismo', text: 'Una parte completa de la página, con su contenido.' },
    { level: 'Layout', text: 'El espacio donde van las piezas. No trae contenido propio.' },
  ];
  protected readonly columns = [
    { key: 'name', label: 'Componente' },
    { key: 'summary', label: 'Qué hace' },
    { key: 'level', label: 'Nivel' },
    { key: 'responsive', label: 'Se adapta' },
    { key: 'usedIn', label: 'Se usa en' },
  ];
  protected readonly rows: TableRow[] = this.groups.flatMap(({ level }) =>
    componentRules
      .filter(({ atomic, brand }) => atomic === level && !brand)
      .map((rule): TableRow => ({
        name: { text: rule.name, link: `/ui-kit/componentes/${rule.id}` },
        summary: rule.summary,
        level: { text: level, tag: levels[level] },
        responsive: isResponsive(rule) ? { text: 'Responsive', tag: { variant: 'glow', icon: 'pi pi-mobile' } } : '',
        usedIn: rule.usedIn.join(', '),
      })),
  );
}
