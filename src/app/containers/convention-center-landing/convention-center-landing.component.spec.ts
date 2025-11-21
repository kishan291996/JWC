import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ConventionCenterLandingComponent } from './convention-center-landing.component';

describe('ConventionCenterLandingComponent', () => {
  let component: ConventionCenterLandingComponent;
  let fixture: ComponentFixture<ConventionCenterLandingComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({ 
      declarations: [ ConventionCenterLandingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConventionCenterLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
