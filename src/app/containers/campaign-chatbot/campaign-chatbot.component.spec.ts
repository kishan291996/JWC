import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CampaignChatbotComponent } from './campaign-chatbot.component';

describe('CampaignChatbotComponent', () => {
  let component: CampaignChatbotComponent;
  let fixture: ComponentFixture<CampaignChatbotComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CampaignChatbotComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignChatbotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
