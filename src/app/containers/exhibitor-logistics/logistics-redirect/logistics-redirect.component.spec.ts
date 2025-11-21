import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogisticsRedirectComponent } from './logistics-redirect.component';

describe('LogisticsRedirectComponent', () => {
  let component: LogisticsRedirectComponent;
  let fixture: ComponentFixture<LogisticsRedirectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LogisticsRedirectComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LogisticsRedirectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
