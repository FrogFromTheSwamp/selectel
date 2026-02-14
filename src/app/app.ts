import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
  <router-outlet />
  `,
  imports: [RouterOutlet],
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('selectel');
}
