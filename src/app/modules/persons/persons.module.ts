import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonsComponent } from './components/persons/persons.component';
import { PersonNamesComponent } from './components/person-names/person-names.component';



@NgModule({
  declarations: [
    PersonsComponent,
    PersonNamesComponent
  ],
  exports: [
    PersonsComponent
  ],
  imports: [
    CommonModule
  ]
})
export class PersonsModule { }
