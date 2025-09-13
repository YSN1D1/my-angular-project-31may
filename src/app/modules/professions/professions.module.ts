import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfessionsComponent } from './components/professions/professions.component';
import { InputProfCompComponent } from './components/input-prof-comp/input-prof-comp.component';
import {AppModule} from "../../app.module";
import { OutputProfCompComponent } from './components/output-prof-comp/output-prof-comp.component';



@NgModule({
  declarations: [
    ProfessionsComponent,
    InputProfCompComponent,
    OutputProfCompComponent
  ],
  exports: [
    ProfessionsComponent
  ],
    imports: [
        CommonModule,

    ]
})

export class ProfessionsModule { }
