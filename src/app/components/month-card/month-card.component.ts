import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-month-card',
  templateUrl: './month-card.component.html',
  styleUrls: ['./month-card.component.scss']
})
export class MonthCardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input()
  selectedMonthInput: string='D'



}
