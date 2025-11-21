import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CecEventDetailsComponent } from './cec-event-details.component';

describe('CecEventDetailsComponent', () => {
  let component: CecEventDetailsComponent;
  let fixture: ComponentFixture<CecEventDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CecEventDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CecEventDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
