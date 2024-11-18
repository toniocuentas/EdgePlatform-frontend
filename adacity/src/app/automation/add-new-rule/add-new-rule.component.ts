import { Component } from '@angular/core';

@Component({
  selector: 'app-add-new-rule',
  templateUrl: './add-new-rule.component.html',
  styleUrl: './add-new-rule.component.scss'
})
export class AddNewRuleComponent {
  appliesToOptions: string[] = ['My', 'My Team', 'My Agency']
}
