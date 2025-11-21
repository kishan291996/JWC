import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FooterFaqsComponent } from './footer-faqs.component';

describe('FooterFaqsComponent', () => {
  let component: FooterFaqsComponent;
  let fixture: ComponentFixture<FooterFaqsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FooterFaqsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterFaqsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
