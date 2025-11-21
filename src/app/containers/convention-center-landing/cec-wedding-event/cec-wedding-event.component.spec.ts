import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CecWeddingEventComponent } from './cec-wedding-event.component';

describe('CecWeddingEventComponent', () => {
  let component: CecWeddingEventComponent;
  let fixture: ComponentFixture<CecWeddingEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CecWeddingEventComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CecWeddingEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
