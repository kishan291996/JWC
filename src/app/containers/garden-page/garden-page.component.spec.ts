import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GardenPageComponent } from './garden-page.component';

describe('GardenPageComponent', () => {
  let component: GardenPageComponent;
  let fixture: ComponentFixture<GardenPageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GardenPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GardenPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
