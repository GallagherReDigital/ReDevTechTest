import { Component, Input, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CounterService } from 'src/app/services/counter.service';

@Component({
  selector: 'app-counter-component',
  templateUrl: './counter.component.html'
})
export class CounterComponent {
  public counter$: Observable<number>;

  @Input('minimalistMode') minimalistMode: boolean = false;
  
  constructor(private counterService: CounterService) {  
    this.counter$ = this.counterService.getCounter();
  }

  public incrementCounter() {
    this.counterService.increaseCounter();
  }
}
