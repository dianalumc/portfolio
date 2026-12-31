import { Component } from '@angular/core';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DataTable } from '../../components/data-table/data-table';
import { contrast } from '../contrast';
import { readPalette } from '../palette';

@Component({
  imports: [AppHeading, DataTable],
  selector: 'app-foundations-page',
  templateUrl: './foundations-page.html',
  styleUrls: ['./page.css', './foundations-page.css'],
})
export class FoundationsPage {
  private readonly styles = getComputedStyle(document.documentElement);

  protected readonly palette = readPalette();

  protected readonly roles = [
    ['--bg', 'Fondo de página'],
    ['--surface', 'Tarjetas y campos'],
    ['--surface-soft', 'Bloque suave y resaltado'],
    ['--text', 'Texto'],
    ['--text-soft', 'Texto secundario'],
    ['--strong', 'Bloque oscuro'],
    ['--active', 'Lo que está activo'],
    ['--icon', 'Íconos'],
    ['--line', 'Borde decorativo'],
    ['--line-control', 'Borde de campo'],
    ['--focus', 'Foco del teclado'],
    ['--danger', 'Error'],
  ].map(([token, name]) => ({ token, name }));

  protected readonly pairColumns = [
    { key: 'name', label: 'Combinación' },
    { key: 'min', label: 'Mínimo' },
    { key: 'light', label: 'Claro' },
    { key: 'dark', label: 'Oscuro' },
  ];
  protected readonly pairs = (() => {
    const light = this.themeReader('light');
    const dark = this.themeReader('dark');
    return [
      ['Texto sobre la página', '--text', '--bg', '4.5'],
      ['Texto sobre bloque suave', '--text', '--surface-soft', '4.5'],
      ['Texto secundario sobre tarjeta', '--text-soft', '--surface', '4.5'],
      ['Texto sobre bloque oscuro', '--on-strong', '--strong', '4.5'],
      ['Texto del botón y sobre lavanda', '--on-brand', '--brand', '4.5'],
      ['Texto en lila: botón con borde', '--text-brand', '--surface', '4.5'],
      ['Mensaje de error', '--danger', '--surface', '4.5'],
      ['Ícono sobre bloque suave', '--icon', '--surface-soft', '3'],
      ['Borde de campo', '--line-control', '--surface', '3'],
      ['Foco del teclado', '--focus', '--bg', '3'],
    ].map(([name, a, b, min]) => ({
      name,
      min,
      light: contrast(light(a), light(b)).toFixed(1),
      dark: contrast(dark(a), dark(b)).toFixed(1),
    }));
  })();

  protected readonly limeOnWhite = contrast(this.token('--lime'), this.token('--white')).toFixed(1);

  // Los cortes no pueden ser variables: CSS no las acepta dentro de @media
  protected readonly screenColumns = [
    { key: 'name', label: 'Pantalla' },
    { key: 'width', label: 'Ancho' },
    { key: 'columns', label: 'Columnas' },
    { key: 'margin', label: 'Margen' },
    { key: 'menu', label: 'Menú' },
  ];
  protected readonly screens = [
    { name: 'Desktop', width: '1001 px o más', columns: 'Hasta 4', margin: this.token('--space-medium'), menu: 'Header completo; Side nav al costado' },
    { name: 'Tablet', width: 'De 701 a 1000 px', columns: 'Hasta 2 o 3', margin: this.token('--space-medium'), menu: 'Drawer; Side nav se despliega' },
    { name: 'Mobile', width: 'Hasta 700 px', columns: '1 o 2', margin: this.token('--space-small'), menu: 'Drawer; Side nav se despliega' },
  ];

  protected readonly spaces = [
    ['--space-tiny', 'Entre título y texto'],
    ['--space-xsmall', 'Entre ícono y texto'],
    ['--space-snug', 'Entre tarjetas chicas'],
    ['--space-small', 'Entre tarjetas'],
    ['--space-regular', 'Dentro de una tarjeta'],
    ['--space-medium', 'Dentro de un bloque'],
    ['--space-wide', 'Dentro de un encabezado'],
    ['--space-large', 'Entre secciones'],
  ].map(([token, use]) => ({ token, use, value: this.token(token) }));

  protected readonly sizes = [
    ['--size-note', 'Fechas y notas'],
    ['--size-small', 'Texto'],
    ['--size-lead', 'Frase de entrada'],
    ['--size-subtitle', 'Título de tarjeta chica'],
    ['--size-title', 'Título de resumen'],
    ['--size-medium', 'Título de tarjeta y de bloque'],
    ['--size-figure', 'Cifras'],
    ['--size-page', 'Título de página'],
    ['--size-large', 'Lo más grande'],
  ].map(([token, use]) => ({ token, use, value: this.token(token) }));

  protected readonly radii = [
    ['--radius-small', 'Campos'],
    ['--radius-regular', 'Imágenes'],
    ['--radius-medium', 'Paneles y tarjetas chicas'],
    ['--radius-large', 'Tarjetas'],
    ['--radius-xlarge', 'Bloques'],
  ].map(([token, use]) => ({ token, use, value: this.token(token) }));

  /** Lee los tokens de un tema aunque no sea el que está activo. */
  private themeReader(theme: 'light' | 'dark') {
    const probe = document.createElement('div');
    probe.dataset['theme'] = theme;
    document.body.append(probe);
    const styles = getComputedStyle(probe);
    const values = new Map(
      ['--text', '--text-soft', '--bg', '--surface', '--surface-soft', '--on-strong', '--strong', '--on-brand', '--brand', '--text-brand', '--danger', '--line-control', '--focus', '--icon'].map(
        (name) => [name, styles.getPropertyValue(name).trim()],
      ),
    );
    probe.remove();
    return (name: string) => values.get(name)!;
  }

  private token(name: string) {
    return this.styles.getPropertyValue(name).trim();
  }
}
