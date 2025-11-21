import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { EventServicesComponent } from './event-services.component';

describe('EventServicesComponent', () => {
  let component: EventServicesComponent;
  let fixture: ComponentFixture<EventServicesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ EventServicesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EventServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
