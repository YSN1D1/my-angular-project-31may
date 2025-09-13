import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsComponent } from './components/forms/forms.component';
import {ReactiveFormsModule} from "@angular/forms";
import { UserFormComponent } from './components/user-form/user-form.component';



@NgModule({
  declarations: [
    FormsComponent,
    UserFormComponent
  ],

  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  exports: [
    FormsComponent
  ]
})
export class FormsModule { }
