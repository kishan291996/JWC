import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CecWalkthroughComponent } from './cec-walkthrough.component';

describe('CecWalkthroughComponent', () => {
  let component: CecWalkthroughComponent;
  let fixture: ComponentFixture<CecWalkthroughComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CecWalkthroughComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CecWalkthroughComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
