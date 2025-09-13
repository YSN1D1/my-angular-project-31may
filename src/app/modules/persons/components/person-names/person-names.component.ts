import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import * as events from "events";

@Component({
  selector: 'app-person-names',
  templateUrl: './person-names.component.html',
  styleUrls: ['./person-names.component.scss']
})
export class PersonNamesComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Output()
  personName= new EventEmitter<string>();
}
