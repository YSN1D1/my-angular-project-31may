import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TakeMonthComponent } from './components/take-month/take-month.component';
import { SelectComponent } from './components/select/select.component';



@NgModule({
  declarations: [
    TakeMonthComponent,
    SelectComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    TakeMonthComponent,
    SelectComponent
  ],
  bootstrap: [TakeMonthComponent]
})
export class TakeMonthModule { }
