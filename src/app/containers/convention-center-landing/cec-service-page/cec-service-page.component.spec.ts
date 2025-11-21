import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CecServicePageComponent } from './cec-service-page.component';

describe('CecServicePageComponent', () => {
  let component: CecServicePageComponent;
  let fixture: ComponentFixture<CecServicePageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CecServicePageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CecServicePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
