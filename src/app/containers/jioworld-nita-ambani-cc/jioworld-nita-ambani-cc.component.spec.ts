import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { JioworldNitaAmbaniCCComponent } from './jioworld-nita-ambani-cc.component';

describe('JioworldNitaAmbaniCCComponent', () => {
  let component: JioworldNitaAmbaniCCComponent;
  let fixture: ComponentFixture<JioworldNitaAmbaniCCComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ JioworldNitaAmbaniCCComponent ]
    })
    .compileComponents();
  })); 

  beforeEach(() => {
    fixture = TestBed.createComponent(JioworldNitaAmbaniCCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
