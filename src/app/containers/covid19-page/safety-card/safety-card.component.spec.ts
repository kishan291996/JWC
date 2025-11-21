import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SafetyCardComponent } from './safety-card.component';

describe('SafetyCardComponent', () => {
  let component: SafetyCardComponent;
  let fixture: ComponentFixture<SafetyCardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SafetyCardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SafetyCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
