import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SimpleDialogComponent } from './components/simple-dialog/simple-dialog.component';
import {MatButtonModule} from "@angular/material/button";
import {MatDialogModule} from "@angular/material/dialog";
import { FirstPopupComponent } from './components/popups/first-popup/first-popup.component';



@NgModule({
  declarations: [
    SimpleDialogComponent,
    FirstPopupComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule
  ],
  exports: [
    SimpleDialogComponent
  ]
})
export class SimpleDialogModule { }
