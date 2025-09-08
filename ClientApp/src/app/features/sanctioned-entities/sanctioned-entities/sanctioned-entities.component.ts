import { Component, OnInit } from '@angular/core';
import { take } from 'rxjs';
import { SanctionedEntity } from 'src/app/models/sanctioned-entity';
import { SanctionedEntitiesService } from 'src/app/services/sanctioned-entities.service';

@Component({
  selector: 'app-sanctioned-entities',
  templateUrl: './sanctioned-entities.component.html',
  styleUrls: ['./sanctioned-entities.component.css']
})
export class SanctionedEntitiesComponent implements OnInit {
  public entities: SanctionedEntity[] = [];

  constructor(private entitiesService: SanctionedEntitiesService) { }

  ngOnInit(): void {
    this.loadEntities();
  }

  loadEntities(): void {
    this.entitiesService.getSanctionedEntities().pipe(take(1)).subscribe(entities => {
      this.entities = entities;
    });
  }
  onEntityAdded(entity: SanctionedEntity) {
    this.entities.push(entity);
  }
  
  trackByEntityId(index: number, entity: SanctionedEntity): string {
  return entity.id;
}

}
