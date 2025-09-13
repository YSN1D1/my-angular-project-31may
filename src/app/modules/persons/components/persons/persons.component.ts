import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-persons',
  templateUrl: './persons.component.html',
  styleUrls: ['./persons.component.scss']
})
export class PersonsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  namePerson: string='Person here !'

  changeName(name:string){
    this.namePerson=name;
  }
}
