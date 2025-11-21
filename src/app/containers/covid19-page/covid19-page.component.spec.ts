import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { Covid19PageComponent } from './covid19-page.component';

describe('Covid19PageComponent', () => {
  let component: Covid19PageComponent;
  let fixture: ComponentFixture<Covid19PageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ Covid19PageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Covid19PageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
