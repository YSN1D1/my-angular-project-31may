import { Component, OnInit } from '@angular/core';
import {personList} from "../../data/person.data";
import {EconomicActorStatus, IPerson} from "../../types/person.type";
import {PersonDataService} from "../../services/person-data.service";

@Component({
  selector: 'app-person-filter',
  templateUrl: './person-filter.component.html',
  styleUrls: ['./person-filter.component.scss']
})
export class PersonFilterComponent implements OnInit {

  constructor(
    private _personDataService:PersonDataService,
  ) { }

    ngOnInit(): void {
  }

  chooseItem(itemArgument:string, entityTypeArgument: string):any{
   this._personDataService.chooseItem(itemArgument, entityTypeArgument);
  }

  itemsToSelect(entityType:string):any{
    return this._personDataService.itemsToSelect(entityType);
  }

  filteredPersonList():any{
    return this._personDataService.filteredPersonList();
  }

}
