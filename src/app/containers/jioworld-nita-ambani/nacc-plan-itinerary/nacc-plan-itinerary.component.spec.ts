import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { NaccPlanItineraryComponent } from './nacc-plan-itinerary.component';

describe('NaccPlanItineraryComponent', () => {
  let component: NaccPlanItineraryComponent;
  let fixture: ComponentFixture<NaccPlanItineraryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ NaccPlanItineraryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NaccPlanItineraryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
