import { Component, Input, Output, EventEmitter, inject, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { SanctionedEntity } from '../../models/sanctioned-entity';
import { SanctionedEntitiesService } from '../../services/sanctioned-entities.service';
import { Subscription } from 'rxjs';
import { Toast } from 'bootstrap';

@Component({
  selector: 'sanctioned-entity-form',
  templateUrl: './sanctioned-entity-form.component.html',
  styleUrls: ['./sanctioned-entity-form.component.css']
})
export class SanctionedEntityForm implements OnDestroy {
  @Input() entities: SanctionedEntity[] = [];

  @Output() newEntityAdded = new EventEmitter<SanctionedEntity>();

  @ViewChild('modalClose') modalClose!: ElementRef<HTMLButtonElement>;

  @ViewChild('toastDiv', { static: true }) toastEl: any;

  public subscription: Subscription | undefined;

  public sanctionedEntitiesService = inject(SanctionedEntitiesService);

  public acceptedLabel: string = 'Rejected';
  public errorText: string = '';

  public formBuilder = inject(FormBuilder);
  public entityForm = this.formBuilder.group({
    id: new FormControl<string>(''),
    name: new FormControl<string>('', Validators.required),
    domicile: new FormControl<string>('', Validators.required),
    accepted: new FormControl<boolean>(false, Validators.required)
  });

  acceptedChange(e: any) {
    this.acceptedLabel = e.target.checked ? 'Accepted' : 'Rejected';
  }

  isNameAndDomicileTaken(): boolean {
    return this.entities.some(e => this.equalsIgnoringCase(e.name, this.entityForm.get('name')?.value as string) &&
      this.equalsIgnoringCase(e.domicile, this.entityForm.get('domicile')?.value as string));
  }

  equalsIgnoringCase(text: string, other: string) {
    return text.localeCompare(other, undefined, { sensitivity: 'base' }) === 0;
  }

  save() {
    if (!this.entityForm.invalid && !this.isNameAndDomicileTaken()) {
      const newEntity = Object.assign(this.entityForm.value);
      this.subscription = this.sanctionedEntitiesService.addSanctionedEntity(newEntity)
        .subscribe({
          next: (value) => {
            this.newEntityAdded.emit(value);
            this.entityForm.reset();
            this.modalClose.nativeElement.click();
          },
          error: () => {
            this.errorText = 'Error adding sanctioned entity';
            const toast = new Toast(this.toastEl.nativeElement, {});
            console.log(toast);
            toast.show();
          }
        });
    }
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
