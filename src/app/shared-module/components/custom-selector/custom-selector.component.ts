import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-custom-selector',
  templateUrl: './custom-selector.component.html',
  styleUrls: ['./custom-selector.component.scss']
})
export class CustomSelectorComponent implements OnInit {

  @Input()
  title: string;

  @Input()
  itemList: string[];

  @Output()
  itemSelectedEvent=new EventEmitter();

  choosenItem: any;

  constructor() { }

  ngOnInit(): void {
  }

  selectItem(item: any) {
    this.choosenItem = item;
    this.itemSelectedEvent.emit(item);
  }

}
