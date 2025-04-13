import { Component, Input, ViewChild } from '@angular/core';
import { Toast } from 'bootstrap';

@Component({
  selector: 'error-toast',
  templateUrl: './error-toast.component.html'
})
export class ErrorToast {
  @Input() errorText: string = '';

  @ViewChild('toastDiv', { static: true }) toastEl: any;

  show() {
    const toast = new Toast(this.toastEl.nativeElement, {});
    toast.show();
  }
}
