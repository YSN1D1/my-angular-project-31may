import { Component, OnInit } from '@angular/core';
import {IPerson} from "../../types/person.type";
import {personList} from "../../data/person.data";

@Component({
  selector: 'app-person-countries',
  templateUrl: './person-countries.component.html',
  styleUrls: ['./person-countries.component.scss']
})
export class PersonCountriesComponent implements OnInit {

  personListArray: IPerson[]=personList;

  choosenCountry: string='not-selected'

  display: boolean = true;

  constructor() { }

  ngOnInit(): void {
  }

  toggleDisplay()  {
    this.display = !this.display;
  }

  chooseCountry(countryArgument: string) {
    this.choosenCountry = countryArgument;
       console.log(this.choosenCountry);
  }

  countriesToSelect(): string[] {
    const countries =  this.personListArray.map(person=>{
      return person.adreess.country
    })
    const uniqeContries = [...new Set(countries)];
    return uniqeContries;
  }

    showFilteredPersonsCards():IPerson[] {

      return this.personListArray.filter(person => {
       return person.adreess.country === this.choosenCountry;
     })

    // if (this.choosenCountry === 'not-selected') {
    //   return this.personListArray;
    // } else {
    //   return this.personListArray.filter(person => {
    //     return person.adreess.country === this.choosenCountry;
    //   })
    // }
  }
}
