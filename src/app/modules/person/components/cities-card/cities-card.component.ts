import {Component, Input, OnInit} from '@angular/core';
import {IPerson} from "../../types/person.type";

@Component({
  selector: 'app-cities-card',
  templateUrl: './cities-card.component.html',
  styleUrls: ['./cities-card.component.scss']
})
export class CitiesCardComponent implements OnInit {

  @Input()
  personCityCardData: IPerson

  constructor() { }

  ngOnInit(): void {
  }

}
