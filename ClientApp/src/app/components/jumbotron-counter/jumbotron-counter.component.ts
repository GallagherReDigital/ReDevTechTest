import { Component } from '@angular/core';
import { CounterService } from '../../services/counter.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-jumbotron-counter',
  templateUrl: './jumbotron-counter.component.html'
})
export class JumbotronCounterComponent {
  public counterService = inject(CounterService);
}
