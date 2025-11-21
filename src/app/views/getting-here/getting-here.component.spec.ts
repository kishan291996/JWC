import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GettingHereComponent } from './getting-here.component';

describe('GettingHereComponent', () => {
  let component: GettingHereComponent;
  let fixture: ComponentFixture<GettingHereComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GettingHereComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GettingHereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
