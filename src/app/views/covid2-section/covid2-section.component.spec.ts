import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { Covid2SectionComponent } from './covid2-section.component';

describe('Covid2SectionComponent', () => {
  let component: Covid2SectionComponent;
  let fixture: ComponentFixture<Covid2SectionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ Covid2SectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Covid2SectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
