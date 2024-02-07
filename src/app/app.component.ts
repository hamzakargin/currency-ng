import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RATES, RATES_DATE, convert } from './rates';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CurrencyPipe, DecimalPipe, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly codes = Object.keys(RATES);
  readonly date = RATES_DATE;
  readonly amount = signal(100);
  readonly from = signal('USD');
  readonly to = signal('EUR');

  readonly result = computed(() => convert(this.amount() || 0, this.from(), this.to()));
  readonly unitRate = computed(() => convert(1, this.from(), this.to()));
  readonly table = computed(() =>
    this.codes
      .filter(code => code !== this.from())
      .map(code => ({ code, value: convert(this.amount() || 0, this.from(), code) })),
  );

  swap() {
    const from = this.from();
    this.from.set(this.to());
    this.to.set(from);
  }
}
