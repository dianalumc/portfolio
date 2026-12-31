import { Component } from '@angular/core';
import { AppHeading } from '../../components/app-heading/app-heading';
import { AppSpark } from '../../components/app-spark/app-spark';
import { showDrafts } from '../../data/drafts';
import { DoDont } from '../../components/do-dont/do-dont';
import { RouterLink } from '@angular/router';
import { AppCard } from '../../components/app-card/app-card';
import { componentRules } from '../rules';
import brand from '../rules/brand.json';

@Component({
  imports: [AppSpark, AppHeading, DoDont, RouterLink, AppCard],
  selector: 'app-brand-page',
  templateUrl: './brand-page.html',
  styleUrls: ['./page.css', './brand-page.css'],
})
export class BrandPage {
  protected readonly showDrafts = showDrafts;
  protected readonly brand = brand;
  protected readonly components = componentRules.filter((rule) => rule.brand);
  protected readonly logos = [
    { tone: 'light', name: 'Sobre claro' },
    { tone: 'dark', name: 'Sobre oscuro' },
    { tone: 'lavender', name: 'Sobre lavanda' },
  ];
  protected readonly colors = [
    { token: '--ink', name: 'Tinta', role: 'Da orden y peso' },
    { token: '--lavender', name: 'Lavanda', role: 'Da calma y personalidad' },
    { token: '--lime', name: 'Lima', role: 'Da energía, en dosis chicas' },
  ];
}
