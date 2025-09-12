import { Component } from '@angular/core';
import { SanctionedEntity } from '../../models/sanctioned-entity';
import { SanctionedEntitiesService } from '../../services/sanctioned-entities.service';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'app-sanctioned-entities',
  templateUrl: './create-sanctioned-entity.component.html'
})
export class CreateSanctionedEntityComponent {
  public newEntity: SanctionedEntity;
  public serverError: string|null = null;

  constructor(private entitiesService: SanctionedEntitiesService, private router: Router) {
    this.newEntity = { id: '', accepted: false, domicile: '', name: ''};
  }

  public save(form: NgForm): void {
    
    if(form.valid && form.enabled){
      this.entitiesService.createNewEntity(this.newEntity)
      .pipe(
        catchError(response => {
          this.serverError = response.error.detail;

          return throwError(response);
        })
      )
      .subscribe(newEntity => {

        if(newEntity){
          this.router.navigate(['/sanctioned-entities']);
        }
        
      });
    }
  }

}
