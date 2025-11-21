import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CecWeddingDetailsComponent } from './cec-wedding-details.component';

describe('CecWeddingDetailsComponent', () => {
  let component: CecWeddingDetailsComponent;
  let fixture: ComponentFixture<CecWeddingDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CecWeddingDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CecWeddingDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
