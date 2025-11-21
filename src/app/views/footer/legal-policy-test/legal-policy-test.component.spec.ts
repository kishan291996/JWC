import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LegalPolicyTestComponent } from './legal-policy-test.component';

describe('LegalPolicyTestComponent', () => {
  let component: LegalPolicyTestComponent;
  let fixture: ComponentFixture<LegalPolicyTestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ LegalPolicyTestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LegalPolicyTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
