import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BenefitsWrapperComponent } from './benefits-wrapper.component';

describe('BenefitsWrapperComponent', () => {
  let component: BenefitsWrapperComponent;
  let fixture: ComponentFixture<BenefitsWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BenefitsWrapperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BenefitsWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
