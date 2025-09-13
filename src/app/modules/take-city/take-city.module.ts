import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TakeCityComponent } from './components/take-city/take-city.component';
import { SelectComponent } from './components/select/select.component';



@NgModule({
  declarations: [
    TakeCityComponent,
    SelectComponent
  ],
  exports: [
    TakeCityComponent
  ],
  imports: [
    CommonModule
  ]
})
export class TakeCityModule { }
