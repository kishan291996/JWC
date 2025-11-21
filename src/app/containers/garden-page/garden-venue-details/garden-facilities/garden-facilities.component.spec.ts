import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GardenFacilitiesComponent } from './garden-facilities.component';

describe('GardenFacilitiesComponent', () => {
  let component: GardenFacilitiesComponent;
  let fixture: ComponentFixture<GardenFacilitiesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GardenFacilitiesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GardenFacilitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
