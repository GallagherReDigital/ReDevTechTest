import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CounterService {

  private counterSubject: BehaviorSubject<number> = new BehaviorSubject(0);
  private counter$ = this.counterSubject.asObservable();

  constructor() {

  }

  public getCounter(): Observable<number> {
    return this.counter$;
  }

  public increaseCounter() : void{
    this.counterSubject.next(this.counterSubject.value + 1);
  }
}
