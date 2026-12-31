import { Component } from '@angular/core';
import { AppNote } from '../../components/app-note/app-note';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DoDont } from '../../components/do-dont/do-dont';
import { AppGrid } from '../../components/app-grid/app-grid';
import { AppCard } from '../../components/app-card/app-card';
import { DataTable } from '../../components/data-table/data-table';
import { Stepper } from '../../components/stepper/stepper';
import en from '../../i18n/en.json';
import es from '../../i18n/es.json';
import { writingRules } from '../rules';

@Component({
  imports: [AppNote, AppHeading, DoDont, AppGrid, AppCard, DataTable, Stepper],
  selector: 'app-writing-page',
  styleUrl: './page.css',
  styles: `
    app-stepper,
    h3 {
      margin-top: var(--space-regular);
    }
  `,
  template: `
    <h1 app-heading size="title">UX writing</h1>
    <p class="lead">Las palabras también son parte del diseño. Los ejemplos salen de este sitio.</p>
    @for (rule of rules; track rule.topic) {
      <section>
        <h2 app-heading>{{ rule.topic }}</h2>
        <p>{{ rule.rule }}</p>
        @for (example of rule.examples; track example.yes) {
          <app-do-dont doLabel="Escribe" [dont]="[example.no]" [do]="[example.yes]" />
        }
        <app-note icon="pi pi-info-circle" [text]="rule.note" />
      </section>
    }
    <section>
      <h2 app-heading>Dos idiomas con archivos JSON</h2>
      <p>Los textos del sitio no están escritos en el código: viven en archivos JSON, uno por idioma. Así se traducen o corrigen sin tocar las pantallas, y sumar otro idioma es sumar otro archivo.</p>
      <app-stepper [steps]="steps" />
      <h3 app-heading size="small">El mismo texto en cada archivo</h3>
      <app-data-table label="Textos en cada idioma" [columns]="columns" [rows]="samples" />
      <app-note icon="pi pi-info-circle" text="El inglés cubre el inicio, los proyectos, los casos, los portafolios y el contacto. Este UI kit sigue en español." />
    </section>
    <section>
      <h2 app-heading>También es UX writing</h2>
      <ul app-grid [columns]="2">
        <li><app-card size="medium" heading="Términos frecuentes" text="Eliminar no es quitar: qué promete cada palabra." icon="pi pi-book" link="/ui-kit/terminos" /></li>
        <li><app-card size="medium" heading="Tipos de dato" text="Cómo se ingresa y se muestra cada dato." icon="pi pi-database" link="/ui-kit/tipos-de-dato" /></li>
      </ul>
    </section>
  `,
})
export class WritingPage {
  protected readonly rules = writingRules;
  protected readonly steps = [
    { title: 'Separar', text: 'Cada texto sale del código y recibe un nombre.' },
    { title: 'Traducir', text: 'Quien traduce trabaja solo con el JSON.' },
    { title: 'Revisar', text: 'Si falta un texto de la interfaz, el sitio no compila.' },
  ];
  protected readonly columns = [
    { key: 'key', label: 'Nombre', kind: 'code' as const },
    { key: 'es', label: 'es.json' },
    { key: 'en', label: 'en.json' },
  ];
  /** Salen de los archivos reales. */
  protected readonly samples = [
    { key: 'home.seeProjects', es: es.home.seeProjects, en: en.home.seeProjects },
    { key: 'contact.send', es: es.contact.send, en: en.contact.send },
    { key: 'contact.nameError', es: es.contact.nameError, en: en.contact.nameError },
  ];
}
