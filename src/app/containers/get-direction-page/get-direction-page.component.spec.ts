import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GetDirectionPageComponent } from './get-direction-page.component';

describe('GetDirectionPageComponent', () => {
  let component: GetDirectionPageComponent;
  let fixture: ComponentFixture<GetDirectionPageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GetDirectionPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GetDirectionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
