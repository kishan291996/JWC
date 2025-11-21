import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CecVenueDetailsHallsComponent } from './cec-venue-details-halls.component';

describe('CecVenueDetailsHallsComponent', () => {
  let component: CecVenueDetailsHallsComponent;
  let fixture: ComponentFixture<CecVenueDetailsHallsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CecVenueDetailsHallsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CecVenueDetailsHallsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
