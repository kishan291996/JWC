import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmallMeetingRoomsComponent } from './small-meeting-rooms.component';

describe('SmallMeetingRoomsComponent', () => {
  let component: SmallMeetingRoomsComponent;
  let fixture: ComponentFixture<SmallMeetingRoomsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmallMeetingRoomsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmallMeetingRoomsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
