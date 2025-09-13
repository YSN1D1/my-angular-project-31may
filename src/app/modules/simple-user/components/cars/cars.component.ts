import { Component, OnInit } from '@angular/core';
import {carsList, ICar} from "../../../../data/cars";

@Component({
  selector: 'app-cars',
  templateUrl: './cars.component.html',
  styleUrls: ['./cars.component.scss']
})
export class CarsComponent implements OnInit {

  carsProperty: ICar[] = carsList

  constructor() { }

  showOffenders(myCarsUser:ICar):boolean {
    return myCarsUser.age <18;
  }

  showAgeForCars(myCarsUer: ICar):string{
    return (myCarsUer.age > 18) ? 'Ок' : 'Несовершеннолетний'
  }

  ngOnInit(): void {
  }

}
