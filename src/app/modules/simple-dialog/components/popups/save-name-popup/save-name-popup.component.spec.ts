import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaveNamePopupComponent } from './save-name-popup.component';

describe('SaveNamePopupComponent', () => {
  let component: SaveNamePopupComponent;
  let fixture: ComponentFixture<SaveNamePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaveNamePopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SaveNamePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
