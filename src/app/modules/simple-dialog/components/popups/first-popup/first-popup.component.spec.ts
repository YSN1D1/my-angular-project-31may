import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstPopupComponent } from './first-popup.component';

describe('FirstPopupComponent', () => {
  let component: FirstPopupComponent;
  let fixture: ComponentFixture<FirstPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FirstPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FirstPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
