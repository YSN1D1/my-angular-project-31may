import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SimpleUserComponent } from './components/simple-user/simple-user.component';
import { CarsComponent } from './components/cars/cars.component';



@NgModule({
  declarations: [
    SimpleUserComponent,
    CarsComponent,
  ],
  imports: [
    CommonModule
  ],
  exports: [
    SimpleUserComponent,

  ],
})
export class SimpleUserModule { }
