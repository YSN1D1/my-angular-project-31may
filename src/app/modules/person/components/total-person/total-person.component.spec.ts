import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TotalPersonComponent } from './total-person.component';

describe('TotalPersonComponent', () => {
  let component: TotalPersonComponent;
  let fixture: ComponentFixture<TotalPersonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TotalPersonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TotalPersonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
