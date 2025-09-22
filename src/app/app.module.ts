import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { MayComponent } from './components/may/may.component';
import { JuneComponent } from './components/june/june.component';
import { SelectMonthComponent } from './components/select-month/select-month.component';
import { MonthCardComponent } from './components/month-card/month-card.component';
import {TakeMonthModule} from "./modules/take-month/take-month.module";
import {TakeCityModule} from "./modules/take-city/take-city.module";
import {PersonsModule} from "./modules/persons/persons.module";
import {ProfessionsModule} from "./modules/professions/professions.module";
import { OutputProfCompComponent } from './modules/components/output-prof-comp/output-prof-comp.component';
import {StylesModule} from "./modules/styles/styles.module";
import {StructureModule} from "./modules/structure/structure.module";
import {SimpleUserModule} from "./modules/simple-user/simple-user.module";
import {CarsComponent} from "./modules/simple-user/components/cars/cars.component";
import {PersonModule} from "./modules/person/person.module";
import {SharedModule} from "./shared-module/shared-module.module";
import {FormsModule} from "./modules/forms/forms.module";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {SimpleDialogModule} from "./modules/simple-dialog/simple-dialog.module";

@NgModule({
  declarations: [
    AppComponent,
    MayComponent,
    JuneComponent,
    SelectMonthComponent,
    MonthCardComponent,
    OutputProfCompComponent,
  ],
  imports: [
    SharedModule,
    BrowserModule,
    TakeMonthModule,
    TakeCityModule,
    PersonsModule,
    ProfessionsModule,
    StylesModule,
    StructureModule,
    SimpleUserModule,
    PersonModule,
    FormsModule,
    BrowserAnimationsModule,
    SimpleDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
