import { Component, computed, input } from '@angular/core';
import { AppNote } from '../../components/app-note/app-note';
import { AppCard } from '../../components/app-card/app-card';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DoDont } from '../../components/do-dont/do-dont';
import { RouterLink } from '@angular/router';
import { DataTable, TableColumn } from '../../components/data-table/data-table';
import { LevelTag } from '../level-tag';
import { StateSamples } from '../state-samples';
import { ComponentDemo } from '../component-demo';
import { componentRules, findRule, versionsOf } from '../rules';

/** Ficha de un componente: todo el texto sale de rules/components.json. */
@Component({
  imports: [AppNote, AppCard, AppHeading, StateSamples, DoDont, RouterLink, ComponentDemo, DataTable, LevelTag],
  selector: 'app-component-page',
  templateUrl: './component-page.html',
  styleUrls: ['./page.css', './component-page.css'],
})
export class ComponentPage {
  readonly id = input.required<string>();
  protected readonly rule = computed(() => findRule(this.id())!);
  protected readonly apiColumns: TableColumn[] = [
    { key: 'name', label: 'Nombre', kind: 'code' },
    { key: 'type', label: 'Tipo', kind: 'code' },
    { key: 'default', label: 'Por defecto' },
    { key: 'text', label: 'Para qué sirve' },
  ];
  protected readonly versions = computed(() => versionsOf(this.rule().id));
  protected readonly sizeColumns: TableColumn[] = [
    { key: 'name', label: 'Medida' },
    { key: 'desktop', label: 'Computadora' },
    { key: 'mobile', label: 'Celular' },
  ];
  protected readonly factColumns: TableColumn[] = [
    { key: 'name', label: 'Dato' },
    { key: 'value', label: 'Detalle' },
  ];
  protected readonly facts = computed(() => [
    { name: 'Selector', value: this.rule().selector },
    { name: 'Estado de carga', value: this.rule().skeleton ?? (this.rule().atomic === 'Layout' ? 'Lo muestra cada pieza que va dentro.' : 'No lo necesita.') },
    { name: 'Tokens', value: this.rule().tokens.join(', ') },
    { name: 'Se usa en', value: this.rule().usedIn.join(', ') },
  ]);
  protected readonly next = computed(
    () => componentRules[(componentRules.indexOf(this.rule()) + 1) % componentRules.length],
  );
}
