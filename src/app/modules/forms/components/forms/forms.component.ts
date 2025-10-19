import { Component, OnInit } from '@angular/core';
import {UntypedFormControl} from "@angular/forms";

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.scss']
})
export class FormsComponent implements OnInit {

  nameInput = new UntypedFormControl('имя не указано')

  cityInput = new UntypedFormControl('имя не указано')


  nameList:string[] = []

  cityList:string[] = []

  constructor() { }

  ngOnInit(): void {
  }


saveName() {
    const name = this.nameInput.value?.trim();
    if (name) {
      this.nameList.push(name);
      this.nameInput.reset();
    }
  }
  saveCity() {
    const city = this.cityInput.value?.trim();
    if (city) {
      this.cityList.push(city);
      this.cityInput.reset();
    }
  }

  removeNameByValue(nameToRemove: string) {
    this.nameList = this.nameList.filter(name => name !== nameToRemove);
  }
  removeCityByValue(cityName: string) {
    this.cityList = this.cityList.filter(name => name !== cityName);
  }

}

