import { Component } from '@angular/core';
import { AppSpark } from '../app-spark/app-spark';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile';
import { language, t } from '../../i18n/i18n';

@Component({
  imports: [AppSpark, RouterLink],
  selector: 'app-footer',
  templateUrl: './app-footer.html',
  styleUrl: './app-footer.css',
  host: { '[attr.lang]': 'language' },
})
export class AppFooter {
  protected readonly language = language;
  protected readonly t = t;
  protected readonly profile = profile;
}
