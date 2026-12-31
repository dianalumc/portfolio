import { Component } from '@angular/core';

/** La estrellita de Diana Lu. Es de adorno, toma el color de --icon y brilla al pasar el puntero. */
@Component({
  selector: 'app-spark',
  template: `<i class="pi pi-sparkles"></i>`,
  styleUrl: './app-spark.css',
  host: { 'aria-hidden': 'true' },
})
export class AppSpark {}
