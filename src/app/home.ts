import {Component} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  template: ` 
  <div>
    <h1>Добро пожаловать в приложение Selectel!</h1>
    <a routerLink="/list">Переход на вторую страницу</a>
  </div>
  `,
  imports: [RouterLink],
})
export class Home {}
