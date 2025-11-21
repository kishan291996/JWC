import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GardenVenueDetailsComponent } from './garden-venue-details.component';

describe('GardenVenueDetailsComponent', () => {
  let component: GardenVenueDetailsComponent;
  let fixture: ComponentFixture<GardenVenueDetailsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GardenVenueDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GardenVenueDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
