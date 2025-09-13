import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TakeMonthComponent } from './take-month.component';

describe('TakeMonthComponent', () => {
  let component: TakeMonthComponent;
  let fixture: ComponentFixture<TakeMonthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TakeMonthComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TakeMonthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
