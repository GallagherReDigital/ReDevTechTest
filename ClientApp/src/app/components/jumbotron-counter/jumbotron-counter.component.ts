import { Component } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CounterService } from 'src/app/services/counter.service';

@Component({
  selector: 'app-jumbotron-counter',
  templateUrl: './jumbotron-counter.component.html'
})
export class JumbotronCounterComponent {
  public counter$: Observable<number>;

  constructor(private counterService: CounterService){
    this.counter$ = this.counterService.getCounter();
  }

}
