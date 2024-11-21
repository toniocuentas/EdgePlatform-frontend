import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { AutomationService } from "@services/automation.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-add-new-rule',
  templateUrl: './add-new-rule.component.html',
  styleUrl: './add-new-rule.component.scss'
})
export class AddNewRuleComponent {
  appliesToOptions: string[] = ['Me', 'My Team', 'My Agency']
  selectCategory: string[] = ['Real State Listings', 'Real State Agent', 'Real State Team']
  selectField: string[] = ['Field 1', 'Field 2', 'Field 3']
  selectRule: string[] = ['Greater Amount', 'Equal Amount', 'Less Amount']
  selectTemplate: string[] = ['Order Template 1', 'Order Template 2', 'Order Template 3']
  selectBudget: string[] = ['$200', '$300', '$400', '$500', '$600', '$700', '$800', '$900']
  showWhenForm: boolean = true
  initialForm: FormGroup; whenForm: FormGroup; useForm: FormGroup;
  newRule: SafeHtml = ''

  constructor(private sanitizer: DomSanitizer,
    private automationService: AutomationService,
    private router: Router) {
    this.initialForm = new FormGroup({
      ruleName: new FormControl('', [Validators.required]),
      appliesTo: new FormControl('', [Validators.required]),
    })
    this.whenForm = new FormGroup({
      category: new FormControl('', Validators.required),
      field: new FormControl('', Validators.required),
      rule: new FormControl('', Validators.required),
      value: new FormControl('', Validators.required)
    })
    this.useForm = new FormGroup({
      template: new FormControl('', [Validators.required]),
      budget: new FormControl('', [Validators.required]),
      approve: new FormControl(false),
    })
  }

  makeRuleString() {
    if (this.whenForm.valid) {
      this.showWhenForm = false;
      const rawString: string = `The category is <span class="highlight">${this.whenForm.get('category')?.value}</span> ` +
        `and the field is <span class="highlight">${this.whenForm.get('field')?.value}</span> ` +
        `and Rule is <span class="highlight">${this.whenForm.get('rule')?.value}</span> ` +
        `with value <span class="highlight">${this.whenForm.get('value')?.value}</span>, Then`;
      this.newRule = this.sanitizer.bypassSecurityTrustHtml(rawString);
    }
  }
  editNewRule() {
    this.newRule = ''
    this.showWhenForm = true;
  }
  clearNewRule() {
    this.whenForm.reset();
    this.editNewRule();
  }
  createNewRule() {
    this.storeNewAutomationRule();
    this.router.navigate(['/adacity/automation/home']).then();
  }


  storeNewAutomationRule() {
    this.automationService.storeNewRule(this.initialForm.get('ruleName')?.value, this.initialForm.get('appliesTo')?.value,
      this.whenForm.get('category')?.value, this.whenForm.get('field')?.value,
      this.whenForm.get('rule')?.value, this.whenForm.get('value')?.value,
      this.useForm.get('template')?.value, this.useForm.get('budget')?.value,
      this.useForm.get('approve')?.value,)
  }
}
