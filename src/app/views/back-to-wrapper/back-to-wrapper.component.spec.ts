import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackToWrapperComponent } from './back-to-wrapper.component';

describe('BackToWrapperComponent', () => {
  let component: BackToWrapperComponent;
  let fixture: ComponentFixture<BackToWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BackToWrapperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BackToWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
