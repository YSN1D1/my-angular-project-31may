import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-input-prof-comp',
  templateUrl: './input-prof-comp.component.html',
  styleUrls: ['./input-prof-comp.component.scss']
})
export class InputProfCompComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input()
  selectProfComp: string = 'D';
}
