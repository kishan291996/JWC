import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CecVenueListingComponent } from './cec-venue-listing.component';

describe('CecVenueListingComponent', () => {
  let component: CecVenueListingComponent;
  let fixture: ComponentFixture<CecVenueListingComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CecVenueListingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CecVenueListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
