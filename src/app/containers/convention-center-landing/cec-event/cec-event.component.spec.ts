import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CecEventComponent } from './cec-event.component';

describe('CecEventComponent', () => {
  let component: CecEventComponent;
  let fixture: ComponentFixture<CecEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CecEventComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CecEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
