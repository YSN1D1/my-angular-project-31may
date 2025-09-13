import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StylesComponent } from './components/styles/styles.component';



@NgModule({
  declarations: [
    StylesComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    StylesComponent
  ]
})
export class StylesModule { }
