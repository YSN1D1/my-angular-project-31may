import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonComponent } from './components/person/person.component';
import { TotalPersonComponent } from './components/total-person/total-person.component';
import { PersonCardComponent } from './components/person-card/person-card.component';
import { PersonCountriesComponent } from './components/person-countries/person-countries.component';
import { PersonCitiesComponent } from './components/person-cities/person-cities.component';
import { CitiesCardComponent } from './components/cities-card/cities-card.component';
import {SharedModule} from "../../shared-module/shared-module.module";
import { PersonFilterComponent } from './components/person-filter/person-filter.component';
import {PersonDataService} from "./services/person-data.service";
import { PersonStatisticsComponent } from './components/person-statistics/person-statistics.component';
import {PersonStatisticsService} from "./services/person-statistics.service";



@NgModule({
  declarations: [
    PersonComponent,
    TotalPersonComponent,
    PersonCardComponent,
    PersonCountriesComponent,
    PersonCitiesComponent,
    CitiesCardComponent,
    PersonFilterComponent,
    PersonStatisticsComponent
  ],
  providers: [
    PersonDataService,
    PersonStatisticsService
  ],
  imports: [
    SharedModule,
    CommonModule
  ],
  exports: [
    PersonComponent
  ],
})
export class PersonModule { }
