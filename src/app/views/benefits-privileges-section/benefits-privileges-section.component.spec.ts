import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { BenefitsPrivilegesSectionComponent } from './benefits-privileges-section.component';

describe('BenefitsPrivilegesSectionComponent', () => {
  let component: BenefitsPrivilegesSectionComponent;
  let fixture: ComponentFixture<BenefitsPrivilegesSectionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BenefitsPrivilegesSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BenefitsPrivilegesSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
