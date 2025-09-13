import {Component, Input, OnInit} from '@angular/core';
import {IPerson} from "../../types/person.type";

@Component({
  selector: 'app-person-card',
  templateUrl: './person-card.component.html',
  styleUrls: ['./person-card.component.scss']
})
export class PersonCardComponent implements OnInit {

  @Input()
  personCardData: IPerson;

  constructor() { }

  ngOnInit(): void {
  }

}
