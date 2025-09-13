import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StructureComponent } from './components/structure/structure.component';
import { ListComponent } from './components/list/list.component';



@NgModule({
  declarations: [
    StructureComponent,
    ListComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    StructureComponent
  ]
})
export class StructureModule { }


