import { Component, OnInit } from '@angular/core';
import {PersonStatisticsService} from "../../services/person-statistics.service";
import {PersonDataService} from "../../services/person-data.service";
import {IPerson} from "../../types/person.type";

@Component({
  selector: 'app-person-statistics',
  templateUrl: './person-statistics.component.html',
  styleUrls: ['./person-statistics.component.scss']
})
export class PersonStatisticsComponent implements OnInit {

  constructor(
    private _personStatisticsService:PersonStatisticsService,
    private _personDataService:PersonDataService,
  ) { }

  ngOnInit(): void {
  }

  getAllPersonsTotalIncome():number {

   return this._personStatisticsService.getAllPersonsTotalIncome()
  }

  getChoosenEntity():string{
    return this._personDataService.getChoosenEntity()
  }

  getEntityType():string{
    return this._personDataService.getEntityType()
  }

  chooseItem(itemArgument:string, entityTypeArgument:string):void {
     this._personDataService.chooseItem(itemArgument, entityTypeArgument)
  }

  itemsToSelect(entityType:string):string[] {
    return this._personDataService.itemsToSelect(entityType)
  }

  filteredPersonList():IPerson[] {
    return this._personDataService.filteredPersonList();
  }

  getFilteredPersonsTotalIncome():number {
    return this._personStatisticsService.getFilteredPersonsTotalIncome();
  }

  getFilteredPersonsAverageIncome():number {
    return this._personStatisticsService.getFilteredPersonsAverageIncome();
  }

}
