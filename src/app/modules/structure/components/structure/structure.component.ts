import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-structure',
  templateUrl: './structure.component.html',
  styleUrls: ['./structure.component.scss']
})
export class StructureComponent implements OnInit {

  statusFirst: string='Elite'


    constructor() { }

  ngOnInit(): void {
  }

  showHelloVIP():boolean{
    return this.statusFirst === 'Elite';
  }


}
