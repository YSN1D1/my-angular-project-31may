import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-take-city',
  templateUrl: './take-city.component.html',
  styleUrls: ['./take-city.component.scss']
})
export class TakeCityComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  nameCity: string='any'

  chooseCity(month:string):void{
    this.nameCity=month;
  }

}
