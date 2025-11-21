import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DownloadableTechSpecsComponent } from './downloadable-tech-specs.component';

describe('DownloadableTechSpecsComponent', () => {
  let component: DownloadableTechSpecsComponent;
  let fixture: ComponentFixture<DownloadableTechSpecsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DownloadableTechSpecsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DownloadableTechSpecsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
