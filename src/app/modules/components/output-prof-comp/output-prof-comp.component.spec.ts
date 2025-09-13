import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutputProfCompComponent } from './output-prof-comp.component';

describe('OutputProfCompComponent', () => {
  let component: OutputProfCompComponent;
  let fixture: ComponentFixture<OutputProfCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OutputProfCompComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OutputProfCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
