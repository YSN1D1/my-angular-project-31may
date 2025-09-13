import { Injectable } from '@angular/core';
import {IPerson} from "../types/person.type";
import {personList} from "../data/person.data";
import {PersonDataService} from "./person-data.service";

@Injectable({
  providedIn: 'any'
})
export class PersonStatisticsService {
  personListArray: IPerson[] = personList;

  constructor(
    private _personDataService:PersonDataService,
  ) { }

  getAllPersonsTotalIncome():number {
    return this.personListArray.reduce(
      (acc,cur)=>{
      return acc + cur.income;
    }, 0)
  }

  getFilteredPersonsTotalIncome():number {
    const filteredPersons = this._personDataService.filteredPersonList()
    return filteredPersons.reduce((acc,cur)=>{
      return acc + cur.income;
    },0)
  }


  getFilteredPersonsAverageIncome():number {
    const filteredPersons = this._personDataService.filteredPersonList()
    const filteredPersonsAmount = filteredPersons.length
    const totalIncome = this.getFilteredPersonsTotalIncome()

    return totalIncome / filteredPersonsAmount;
  }



}


