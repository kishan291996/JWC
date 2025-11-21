import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CecVenueDetailsMeetingPackageComponent } from './cec-venue-details-meeting-package.component';

describe('CecVenueDetailsMeetingPackageComponent', () => {
  let component: CecVenueDetailsMeetingPackageComponent;
  let fixture: ComponentFixture<CecVenueDetailsMeetingPackageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CecVenueDetailsMeetingPackageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CecVenueDetailsMeetingPackageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
