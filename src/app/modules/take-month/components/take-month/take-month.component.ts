import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-take-month',
  templateUrl: './take-month.component.html',
  styleUrls: ['./take-month.component.scss']
})
export class TakeMonthComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  month: string='Bazuka'

  changeMonth(month:string): void {
    this.month=month;
  }
}
