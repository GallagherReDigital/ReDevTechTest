import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SanctionedEntitiesService } from '../../../services/sanctioned-entities.service';
import { SanctionedEntity } from 'src/app/models/sanctioned-entity';

@Component({
  selector: 'app-sanctioned-entity-form',
  templateUrl: './sanctioned-entity-form.component.html',
  styleUrls: ['./sanctioned-entity-form.component.css']
})
export class AddSanctionedEntityComponent {
@Output() entityAdded = new EventEmitter<SanctionedEntity>();
  form!: FormGroup;
  submitted = false;
  outcomeMessage = '';

  constructor(private fb: FormBuilder, private service: SanctionedEntitiesService) {}
  
  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      domicile: ['', Validators.required],
      accepted: [false]
    });
  }

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) return;

    this.service.addSanctionedEntity(this.form.value).subscribe({
      next: entity => {
        this.outcomeMessage = 'Entity added successfully!';
        this.form.reset({ accepted: false });
        this.submitted = false;
        this.entityAdded.emit(entity);
      },
      error: err => {
      if (err.status === 409 && err.error?.message) {
        this.outcomeMessage = err.error?.message;
      } else {
        this.outcomeMessage = 'Failed to add entity.';
      }
        this.submitted = false;
      }
    });
  }

  get f() {
    return this.form.controls;
  }
}