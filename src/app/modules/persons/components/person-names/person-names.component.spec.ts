import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonNamesComponent } from './person-names.component';

describe('PersonNamesComponent', () => {
  let component: PersonNamesComponent;
  let fixture: ComponentFixture<PersonNamesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PersonNamesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonNamesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
