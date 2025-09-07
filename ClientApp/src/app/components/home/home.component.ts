import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CounterService } from 'src/app/services/counter.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
count$!: Observable<number>;

  constructor(private counterService: CounterService) { 
    this.count$ = this.counterService.count$;
  }
}
