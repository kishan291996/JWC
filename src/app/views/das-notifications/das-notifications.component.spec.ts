import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DasNotificationsComponent } from './das-notifications.component';

describe('DasNotificationsComponent', () => {
  let component: DasNotificationsComponent;
  let fixture: ComponentFixture<DasNotificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DasNotificationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DasNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
