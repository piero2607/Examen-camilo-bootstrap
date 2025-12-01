import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from './store/store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Store],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('AngularExamen');
}
