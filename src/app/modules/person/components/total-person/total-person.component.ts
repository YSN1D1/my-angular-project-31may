import { Component, OnInit } from '@angular/core';
import {personList} from "../../data/person.data";
import {IPerson} from "../../types/person.type";

@Component({
  selector: 'app-total-person',
  templateUrl: './total-person.component.html',
  styleUrls: ['./total-person.component.scss']
})
export class TotalPersonComponent implements OnInit {
 totalPersonList: IPerson[]= personList;
  constructor() { }

  ngOnInit(): void {
  }

}
