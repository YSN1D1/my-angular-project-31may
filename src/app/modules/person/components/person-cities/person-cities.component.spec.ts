import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonCitiesComponent } from './person-cities.component';

describe('PersonCitiesComponent', () => {
  let component: PersonCitiesComponent;
  let fixture: ComponentFixture<PersonCitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PersonCitiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonCitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
