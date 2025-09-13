import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputProfCompComponent } from './input-prof-comp.component';

describe('InputProfCompComponent', () => {
  let component: InputProfCompComponent;
  let fixture: ComponentFixture<InputProfCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InputProfCompComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InputProfCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
