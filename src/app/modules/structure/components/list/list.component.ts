import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

  namesList: string[]=['Bob','Peter','Eeva','John','Talgat']
  cityList: string[]=['Almaty','Astana','Karaganda','Aktobe','Atyrau']

  constructor() { }

  ngOnInit(): void {
  }

}
