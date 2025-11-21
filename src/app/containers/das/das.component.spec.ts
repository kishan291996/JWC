import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DasComponent } from './das.component';

describe('DasComponent', () => {
  let component: DasComponent;
  let fixture: ComponentFixture<DasComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
