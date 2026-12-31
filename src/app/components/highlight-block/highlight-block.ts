import { Component, input } from '@angular/core';
import { Tag } from '../tag/tag';
import { AppHeading } from '../app-heading/app-heading';
import type { CaseStudy } from '../../data/projects';

/** Lo más importante de un caso, con las vistas que cambian según la persona. */
@Component({
  imports: [Tag, AppHeading],
  selector: 'app-highlight-block',
  templateUrl: './highlight-block.html',
  styleUrl: './highlight-block.css',
})
export class HighlightBlock {
  readonly data = input.required<NonNullable<CaseStudy['highlight']>>();
}
