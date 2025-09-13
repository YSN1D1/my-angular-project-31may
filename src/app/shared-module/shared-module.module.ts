import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomSelectorComponent } from './components/custom-selector/custom-selector.component';
import { DropdownSelectorComponent } from './components/dropdown-selector/dropdown-selector.component';



@NgModule({
  declarations: [
    CustomSelectorComponent,
    DropdownSelectorComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    CustomSelectorComponent,
    DropdownSelectorComponent
  ]
})
export class SharedModule { }
