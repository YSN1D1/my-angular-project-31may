import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-professions',
  templateUrl: './professions.component.html',
  styleUrls: ['./professions.component.scss']
})
export class ProfessionsComponent implements OnInit {

  propertiesTitle: string = 'Professions';

  constructor() { }

  ngOnInit(): void {
  }

  clickAlert(): void {
    alert('Professions alert works');
  }
  clickProfession(spec: string): void {
    this.propertiesTitle = spec;
  }
}
