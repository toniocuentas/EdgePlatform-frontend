import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomationTemplateComponent } from './automation-template.component';

describe('AutomationTemplateComponent', () => {
  let component: AutomationTemplateComponent;
  let fixture: ComponentFixture<AutomationTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutomationTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutomationTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
