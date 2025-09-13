import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TakeCityComponent } from './take-city.component';

describe('TakeCityComponent', () => {
  let component: TakeCityComponent;
  let fixture: ComponentFixture<TakeCityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TakeCityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TakeCityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
