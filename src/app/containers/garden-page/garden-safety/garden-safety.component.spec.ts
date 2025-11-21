import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GardenSafetyComponent } from './garden-safety.component';

describe('GardenSafetyComponent', () => {
  let component: GardenSafetyComponent;
  let fixture: ComponentFixture<GardenSafetyComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GardenSafetyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GardenSafetyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
