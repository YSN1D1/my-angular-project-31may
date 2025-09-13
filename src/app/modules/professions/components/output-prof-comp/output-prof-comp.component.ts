import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-output-prof-comp',
  templateUrl: './output-prof-comp.component.html',
  styleUrls: ['./output-prof-comp.component.scss']
})
export class OutputProfCompComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  @Output()
  profOutput = new EventEmitter<string>();
}
