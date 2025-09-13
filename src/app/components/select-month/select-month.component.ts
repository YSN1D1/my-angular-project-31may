import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-select-month',
  templateUrl: './select-month.component.html',
  styleUrls: ['./select-month.component.scss']
})
export class SelectMonthComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  selectedMonth: string='not selected'

  selectMonth(month: string, ):void{
    this.selectedMonth=month;
  }

}
