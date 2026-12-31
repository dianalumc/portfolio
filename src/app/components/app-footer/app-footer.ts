import { Component } from '@angular/core';
import { AppSpark } from '../app-spark/app-spark';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile';

@Component({
  imports: [AppSpark, RouterLink],
  selector: 'app-footer',
  templateUrl: './app-footer.html',
  styleUrl: './app-footer.css',
})
export class AppFooter {
  protected readonly profile = profile;
}
