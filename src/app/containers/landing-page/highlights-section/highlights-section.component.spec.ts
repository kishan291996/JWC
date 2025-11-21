import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HighlightsSectionComponent } from './highlights-section.component';

describe('HighlightsSectionComponent', () => {
  let component: HighlightsSectionComponent;
  let fixture: ComponentFixture<HighlightsSectionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HighlightsSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HighlightsSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
