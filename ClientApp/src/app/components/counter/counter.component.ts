import { Component } from '@angular/core';
import { CounterService } from '../../services/counter.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-counter-component',
  templateUrl: './counter.component.html'
})
export class CounterComponent {
  public counterService = inject(CounterService);
}
