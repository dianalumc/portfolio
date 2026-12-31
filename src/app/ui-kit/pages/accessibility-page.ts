import { Component, computed, inject, signal } from '@angular/core';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DataTable } from '../../components/data-table/data-table';
import { AppCard } from '../../components/app-card/app-card';
import { Select } from '../../components/select/select';
import { Stepper } from '../../components/stepper/stepper';
import { Stats } from '../../components/stats/stats';
import { ThemeService } from '../../theme';
import { contrast } from '../contrast';
import { WcagMatrix } from '../wcag-matrix';
import { componentRules } from '../rules';
import { criteria, Status, statuses } from '../rules/accessibility-matrix';
import rules from '../rules/accessibility.json';

const count = (status: Status) => criteria.filter((item) => item.status === status).length;

@Component({
  imports: [AppHeading, DataTable, AppCard, Select, Stats, Stepper, WcagMatrix],
  selector: 'app-accessibility-page',
  templateUrl: './accessibility-page.html',
  styleUrls: ['./page.css', './accessibility-page.css'],
})
export class AccessibilityPage {
  private readonly theme = inject(ThemeService).theme;

  protected readonly rules = rules;
  /** Los totales salen de la matriz: al cambiar un estado, cambian solos. */
  protected readonly totals = statuses.map((status) => ({ value: String(count(status)), label: status.toLowerCase() }));
  protected readonly totalNote = `De ${criteria.length} criterios de los niveles A y AA.`;
  protected readonly passing = count('Cumple');
  protected readonly applicable = criteria.length - count('No aplica');
  protected readonly coverage = Math.floor((this.passing / this.applicable) * 100);
  protected readonly missing = [
    {
      title: 'Por corregir',
      items: criteria.flatMap((item) =>
        item.status === 'No cumple'
          ? { name: `${item.id} ${item.name}`, text: item.missing.map(({ text }) => text).join(' ') }
          : [],
      ),
    },
    {
      title: 'Por probar',
      items: criteria.flatMap((item) =>
        item.status === 'Por probar' ? { name: `${item.id} ${item.name}`, text: item.pending } : [],
      ),
    },
  ];

  protected readonly componentColumns = [
    { key: 'name', label: 'Componente' },
    { key: 'a11y', label: 'Qué cuida' },
  ];
  protected readonly components = componentRules.map((rule) => ({
    name: { text: rule.name, link: `/ui-kit/componentes/${rule.id}` },
    a11y: rule.a11y.join(' '),
  }));
  protected readonly keyColumns = [
    { key: 'key', label: 'Tecla', kind: 'pill' as const },
    { key: 'action', label: 'Qué hace' },
  ];
  protected readonly colors = [
    { value: '--text', label: 'Texto' },
    { value: '--text-soft', label: 'Texto secundario' },
    { value: '--bg', label: 'Fondo de página' },
    { value: '--surface-soft', label: 'Bloque suave' },
    { value: '--strong', label: 'Bloque oscuro' },
    { value: '--on-strong', label: 'Texto sobre bloque oscuro' },
    { value: '--brand', label: 'Lavanda' },
    { value: '--accent', label: 'Lima' },
    { value: '--icon', label: 'Íconos' },
    { value: '--danger', label: 'Error' },
  ];
  protected readonly text = signal('--text');
  protected readonly background = signal('--surface-soft');
  protected readonly ratio = computed(() => {
    this.theme(); // los valores cambian con el tema
    const styles = getComputedStyle(document.documentElement);
    const hex = (token: string) => styles.getPropertyValue(token).trim();
    return contrast(hex(this.text()), hex(this.background()));
  });
  protected readonly results = computed(() =>
    [
      { name: 'Texto normal', min: 4.5 },
      { name: 'Texto grande', min: 3 },
      { name: 'Íconos y bordes de campos', min: 3 },
    ].map((item) => ({ ...item, passes: this.ratio() >= item.min })),
  );
  /** Se corta hacia abajo: 4.49 no debe mostrarse como 4.5. */
  protected readonly shown = computed(() => (Math.floor(this.ratio() * 10) / 10).toFixed(1));
}
