import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonCountriesComponent } from './person-countries.component';

describe('PersonCountriesComponent', () => {
  let component: PersonCountriesComponent;
  let fixture: ComponentFixture<PersonCountriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PersonCountriesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonCountriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
