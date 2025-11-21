import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ArtStoreSectionComponent } from './art-store-section.component';

describe('ArtStoreSectionComponent', () => {
  let component: ArtStoreSectionComponent;
  let fixture: ComponentFixture<ArtStoreSectionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ArtStoreSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ArtStoreSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
