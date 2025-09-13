import { Component, OnInit } from '@angular/core';
import {personList} from "../../data/person.data";
import {IPerson} from "../../types/person.type";

@Component({
  selector: 'app-person-cities',
  templateUrl: './person-cities.component.html',
  styleUrls: ['./person-cities.component.scss']
})
export class PersonCitiesComponent implements OnInit {

  personListArray: IPerson[] = personList;

  choosenCity: string ='not-selected'

  constructor() { }

  ngOnInit(): void {
  }

  chooseCity(cityArgument: string) {
    this.choosenCity = cityArgument;
    console.log(this.choosenCity);
  }

  citiesToSelect(): string[] {
    const cities =  this.personListArray.map(argumentA=>{
      return argumentA.adreess.city
    })
    const uniqeCities = [...new Set(cities)];
    return uniqeCities;
  }

  showFilteredByCity(): IPerson[] {
    if (this.choosenCity === 'not-selected') {
      return this.personListArray;
    } else {
      return this.personListArray.filter(argumentB => {
        if (argumentB.adreess.city === this.choosenCity) {
          return true;
        } else  {
          return false;
        }
    })
    }
  }

}
