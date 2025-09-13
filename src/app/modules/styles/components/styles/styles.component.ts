import { Component, OnInit } from '@angular/core';
import {reduce} from "rxjs";

@Component({
  selector: 'app-styles',
  templateUrl: './styles.component.html',
  styleUrls: ['./styles.component.scss']
})
export class StylesComponent implements OnInit {
  color: string | null  = 'dodgerblue';
  fontSize: string | null = '8';
  display: boolean = true;

  statusClass: string = 'premium';



  constructor() { }

  ngOnInit(): void {
  }
  changeColorPopup(): void {
    this.color = prompt('укажите цвет');
  }

  changeSizePopup(event: MouseEvent): void {
    event.stopPropagation();
    this.fontSize = prompt('укажи размер шрифта') + 'px';
  }

  toggleDisplay(): void {
    this.display = !this.display;
  }

  changeStatus(status:string): void {
    this.statusClass = status;
  }
  }
