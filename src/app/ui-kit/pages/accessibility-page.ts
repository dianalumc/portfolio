import { Component, computed, inject, signal } from '@angular/core';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DataTable } from '../../components/data-table/data-table';
import { AppCard } from '../../components/app-card/app-card';
import { Select } from '../../components/select/select';
import { Stepper } from '../../components/stepper/stepper';
import { ThemeService } from '../../theme';
import { contrast } from '../contrast';
import { componentRules } from '../rules';
import rules from '../rules/accessibility.json';

@Component({
  imports: [AppHeading, DataTable, AppCard, Select, Stepper],
  selector: 'app-accessibility-page',
  templateUrl: './accessibility-page.html',
  styleUrls: ['./page.css', './accessibility-page.css'],
})
export class AccessibilityPage {
  private readonly theme = inject(ThemeService).theme;

  protected readonly rules = rules;
  protected readonly components = componentRules;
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
