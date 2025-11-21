import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CecVenueDetailsComponent } from './cec-venue-details.component';

describe('CecVenueDetailsComponent', () => {
  let component: CecVenueDetailsComponent;
  let fixture: ComponentFixture<CecVenueDetailsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CecVenueDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CecVenueDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
