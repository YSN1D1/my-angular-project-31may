import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SimpleDialogComponent } from './components/simple-dialog/simple-dialog.component';
import {MatButtonModule} from "@angular/material/button";
import {MatDialogModule} from "@angular/material/dialog";
import { FirstPopupComponent } from './components/popups/first-popup/first-popup.component';
import { ConfirmPopupComponent } from './components/popups/confirm-popup/confirm-popup.component';
import { SaveNamePopupComponent } from './components/popups/save-name-popup/save-name-popup.component';
import {MatInputModule} from "@angular/material/input";
import {MatFormFieldModule} from "@angular/material/form-field";
import {ReactiveFormsModule} from "@angular/forms";



@NgModule({
  declarations: [
    SimpleDialogComponent,
    FirstPopupComponent,
    ConfirmPopupComponent,
    SaveNamePopupComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
  ],
  exports: [
    SimpleDialogComponent
  ]
})
export class SimpleDialogModule { }
