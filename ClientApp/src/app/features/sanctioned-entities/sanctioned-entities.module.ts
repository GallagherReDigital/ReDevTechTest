import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SanctionedEntitiesComponent } from './sanctioned-entities/sanctioned-entities.component';
import { AddSanctionedEntityComponent } from './sanctioned-entity-form/sanctioned-entity-form.component';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    SanctionedEntitiesComponent,
    AddSanctionedEntityComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class SanctionedEntitiesModule { }
