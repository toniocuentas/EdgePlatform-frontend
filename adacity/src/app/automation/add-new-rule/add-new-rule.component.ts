import {Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import {AutomationService} from "@services/automation.service";
import {ActivatedRoute, Router} from "@angular/router";
import { checkTrueValidator } from "../../shared/form-validators/checkbox-true.validator";
import {OverlayPanel} from "primeng/overlaypanel";

@Component({
  selector: 'app-add-new-rule',
  templateUrl: './add-new-rule.component.html',
  styleUrl: './add-new-rule.component.scss'
})
export class AddNewRuleComponent implements OnInit {
  appliesToOptions: any[] = [{name: 'Me'},{name: 'My Team'},{name: 'My Agency'}]
  selectCategory: any[] = [ { name: 'Real State Listings' }, { name: 'Real State Agent' }, { name: 'Real State Team' } ]
  selectField: any[] = [ { name: 'Field 1' }, { name: 'Field 2' }, { name: 'Field 3' } ]
  selectRule: any[] = [ { name: 'Greater Amount' }, { name: 'Equal Amount' }, { name: 'Less Amount' } ]
  // selectBudget: any[] = [ { name: '$200' }, { name: '$300' }, { name: '$400' }, { name: '$500' }, { name: '$600' }, { name: '$700' }, { name: '$800' }, { name: '$900' } ]
  selectTemplate: any[] = [ { name: 'Order Template 1' }, { name: 'Order Template 2' }, { name: 'Order Template 3' } ]
  daysOfTheWeek: any[] = [{ name: 'Monday' }, { name: 'Tuesday' }, { name: 'Wednesday' }, { name: 'Thursday' }, { name: 'Friday' }, { name: 'Saturday' }, { name: 'Sunday' }];
  selectDuration: any[] = [{name: 'First'}, {name: 'Second'}, {name: 'Third'}, {name: 'Fourth'}, {name: 'Last'}];
  selectDay: any[] = [{name: 'Day'}, {name: 'Weekday'}, {name: 'Weekend day'}, { name: 'Monday' }, { name: 'Tuesday' }, { name: 'Wednesday' }, { name: 'Thursday' }, { name: 'Friday' }, { name: 'Saturday' }, { name: 'Sunday' }];
  showWhenForm: boolean = true
  initialForm: FormGroup; whenForm: FormGroup; useForm: FormGroup;
  newRule: SafeHtml = ''
  ruleId: string | null = null;
  editMode: boolean = false;
  ruleToEdit: any
  @ViewChild('op') updateFrequencyOverlay!: OverlayPanel;
  updateFrequencyForm: FormGroup;

  constructor(private sanitizer: DomSanitizer,
              private automationService: AutomationService,
              private router: Router,
              private route: ActivatedRoute,) {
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
      template: new FormControl(null, [Validators.required]),
      budget: new FormControl(null, [Validators.required]),
      approve: new FormControl(false, [checkTrueValidator()]),
    })
    this.updateFrequencyForm = new FormGroup({
      startDate: new FormControl(null, [Validators.required]),
      startTime: new FormControl(null, [Validators.required]),
      endDate: new FormControl(null),
      repeatOn: new FormControl(null),
      monthly: new FormGroup(
        {
          option: new FormControl(null, [Validators.required]),
          day: new FormControl(1),
          month: new FormControl(1),
          selectDuration: new FormControl(null),
          selectDay: new FormControl(null),
        }
      )
    })
  }
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.ruleId = params.get('id');
      this.editMode = this.ruleId !== null;
    });
    if(this.editMode){
      this.ruleToEdit = this.automationService.getRuleById(Number(this.ruleId));
      console.log(this.ruleToEdit,this.ruleToEdit.appliesTo.name);
      this.initialForm.get('ruleName')?.setValue(this.ruleToEdit.name);
      this.initialForm.get('appliesTo')?.setValue(this.ruleToEdit.appliesTo);
      this.whenForm.get('category')?.setValue(this.ruleToEdit.category);
      this.whenForm.get('field')?.setValue(this.ruleToEdit.field);
      this.whenForm.get('rule')?.setValue(this.ruleToEdit.rule);
      this.whenForm.get('value')?.setValue(this.ruleToEdit.value);
      this.makeRuleString();
      this.useForm.get('template')?.setValue(this.ruleToEdit.template);
      this.useForm.get('budget')?.setValue(this.ruleToEdit.budget);
    }
  }

  makeRuleString() {
    if(this.whenForm.valid) {
      this.showWhenForm = false;
      const rawString: string = `The category is <span class="highlight">${this.whenForm.get('category')?.value.name}</span> ` +
        `and the field is <span class="highlight">${this.whenForm.get('field')?.value.name}</span> ` +
        `and Rule is <span class="highlight">${this.whenForm.get('rule')?.value.name}</span> ` +
        `with value <span class="highlight">${this.whenForm.get('value')?.value}</span>, Then`;
      this.newRule = this.sanitizer.bypassSecurityTrustHtml(rawString);
    }
  }
  editNewRule() {
    this.newRule = ''
    this.showWhenForm= true;
  }
  clearNewRule() {
    this.whenForm.reset();
    this.editNewRule();
  }
  allFormsValid(): boolean {
    return this.initialForm.valid && this.whenForm.valid && this.useForm.valid;
  }
  createNewRule() {
    console.log('hi')
    this.storeNewAutomationRule();
    this.router.navigate(['/adacity/automation/home']).then();
  }
  updateRule(){
    let pos: number = Number(this.ruleId);
  }

  storeNewAutomationRule(){
    this.automationService.storeNewRule(this.initialForm.get('ruleName')?.value, this.initialForm.get('appliesTo')?.value,
                                        this.whenForm.get('category')?.value, this.whenForm.get('field')?.value,
                                        this.whenForm.get('rule')?.value, this.whenForm.get('value')?.value,
                                        this.useForm.get('template')?.value, this.useForm.get('budget')?.value,
                                        this.useForm.get('approve')?.value,)
  }

  closeUpdateFrequencyOverlay() {
    this.updateFrequencyOverlay.hide();
  }
}
