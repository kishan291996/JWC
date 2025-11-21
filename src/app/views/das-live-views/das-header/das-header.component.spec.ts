import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DasHeaderComponent } from './das-header.component';

describe('DasHeaderComponent', () => {
  let component: DasHeaderComponent;
  let fixture: ComponentFixture<DasHeaderComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DasHeaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DasHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
