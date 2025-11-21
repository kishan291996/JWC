import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CulturalCentrePageComponent } from './cultural-centre-page.component';

describe('CulturalCentrePageComponent', () => {
  let component: CulturalCentrePageComponent;
  let fixture: ComponentFixture<CulturalCentrePageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CulturalCentrePageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CulturalCentrePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
