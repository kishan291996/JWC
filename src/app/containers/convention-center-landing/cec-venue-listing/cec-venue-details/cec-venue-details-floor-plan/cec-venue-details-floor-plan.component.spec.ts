import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CecVenueDetailsFloorPlanComponent } from './cec-venue-details-floor-plan.component';

describe('CecVenueDetailsFloorPlanComponent', () => {
  let component: CecVenueDetailsFloorPlanComponent;
  let fixture: ComponentFixture<CecVenueDetailsFloorPlanComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CecVenueDetailsFloorPlanComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CecVenueDetailsFloorPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
