import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GardenArchivesComponent } from './garden-archives.component';

describe('GardenArchivesComponent', () => {
  let component: GardenArchivesComponent;
  let fixture: ComponentFixture<GardenArchivesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GardenArchivesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GardenArchivesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
