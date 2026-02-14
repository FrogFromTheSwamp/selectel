import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-listFirst',
  standalone: true,
  template: `
    <div>
      <p>Выбрано: {{ selectedCount }}</p>
      <p>Сумма значений: {{ selectedSum }}</p>
      <hr />
      <h1>List:</h1>

      @for (item of array; track item.id) {
        <div>
          <label>
            <input type="checkbox" [(ngModel)]="item.checked" />
            {{ item.name }}: {{ item.value }}
          </label>
        </div>
      }
    </div>
  `,
  imports: [FormsModule],
})
export class List {
  array = [
    { id: 1, name: 'Item 1', value: 10, checked: false },
    { id: 2, name: 'Item 2', value: 20, checked: false },
    { id: 3, name: 'Item 3', value: 30, checked: false },
  ];

  get selectedCount() {
    return this.array.filter((item) => item.checked).length;
  }

  get selectedSum() {
    return this.array.filter((item) => item.checked).reduce((sum, item) => sum + item.value, 0);
  }
}
