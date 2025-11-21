import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { JioworldNitaAmbaniComponent } from './jioworld-nita-ambani.component';

describe('JioworldNitaAmbaniComponent', () => {
  let component: JioworldNitaAmbaniComponent;
  let fixture: ComponentFixture<JioworldNitaAmbaniComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ JioworldNitaAmbaniComponent ]
    })
    .compileComponents();
  })); 

  beforeEach(() => {
    fixture = TestBed.createComponent(JioworldNitaAmbaniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
