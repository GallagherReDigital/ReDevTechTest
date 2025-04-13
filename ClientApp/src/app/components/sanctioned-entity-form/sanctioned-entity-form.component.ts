import { Component, Input, Output, EventEmitter, inject, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SanctionedEntity } from '../../models/sanctioned-entity';
import { SanctionedEntitiesService } from '../../services/sanctioned-entities.service';

@Component({
  selector: 'sanctioned-entity-form',
  templateUrl: './sanctioned-entity-form.component.html',
  styleUrls: ['./sanctioned-entity-form.component.css']
})
export class SanctionedEntityForm {
  @Input() entities: SanctionedEntity[] = [];

  @Output() newEntityAdded = new EventEmitter<SanctionedEntity>();

  @ViewChild('modalClose') modalClose!: ElementRef<HTMLButtonElement>;

  public sanctionedEntitiesService = inject(SanctionedEntitiesService);

  public acceptedLabel: string = 'Rejected';

  public formBuilder = inject(FormBuilder);
  public newEntity = new SanctionedEntity();
  public entityForm = this.formBuilder.group({
    id:[''],
    name: ['', Validators.required],
    domicile: ['', Validators.required],
    accepted: [false]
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
      this.newEntity = Object.assign(this.entityForm.value);
      this.sanctionedEntitiesService.addSanctionedEntity(this.newEntity);
      this.newEntityAdded.emit(this.newEntity);
      this.entityForm.reset();
      this.modalClose.nativeElement.click();
    }
  }
}
