import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ExperiencesGardenSliderComponent } from './experiences-garden-slider.component';

describe('ExperiencesGardenSliderComponent', () => {
  let component: ExperiencesGardenSliderComponent;
  let fixture: ComponentFixture<ExperiencesGardenSliderComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ExperiencesGardenSliderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExperiencesGardenSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
