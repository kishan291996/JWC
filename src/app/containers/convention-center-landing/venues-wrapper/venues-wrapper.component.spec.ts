import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { VenuesWrapperComponent } from './venues-wrapper.component';

describe('VenuesWrapperComponent', () => {
  let component: VenuesWrapperComponent;
  let fixture: ComponentFixture<VenuesWrapperComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ VenuesWrapperComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VenuesWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
