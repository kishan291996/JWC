import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ExploreVenuesWrapperComponent } from './explore-venues-wrapper.component';

describe('ExploreVenuesWrapperComponent', () => {
  let component: ExploreVenuesWrapperComponent;
  let fixture: ComponentFixture<ExploreVenuesWrapperComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ExploreVenuesWrapperComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExploreVenuesWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
