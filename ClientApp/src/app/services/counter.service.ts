import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CounterService {

  private currentCount: number;

  constructor() {
    this.currentCount = 0;
  }

  public getCount(): number {
    return this.currentCount;
  }

  public incrementCount() {
    return this.currentCount++;
  }
}
