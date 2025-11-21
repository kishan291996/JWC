import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DaSquareComponent } from './da-square.component';

describe('DaSquareComponent', () => {
  let component: DaSquareComponent;
  let fixture: ComponentFixture<DaSquareComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DaSquareComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DaSquareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
