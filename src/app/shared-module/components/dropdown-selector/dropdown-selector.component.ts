import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-dropdown-selector',
  templateUrl: './dropdown-selector.component.html',
  styleUrls: ['./dropdown-selector.component.scss']
})
export class DropdownSelectorComponent implements OnInit {

  @Input()
  title: string;

  @Input()
  name: string

  @Input()
  itemList: string[];

  @Output()
  itemSelectedEvent = new EventEmitter();

  choosenItem: any;


  constructor() {
  }

  ngOnInit(): void {
  }

  selectItem(event: Event): void {

    this.choosenItem = (event.target as HTMLInputElement).value;
    this.itemSelectedEvent.emit(this.choosenItem);
  }
}
