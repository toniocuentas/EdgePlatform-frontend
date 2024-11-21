import { Injectable } from '@angular/core';
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AutomationService {

  constructor() { }

  storeNewRule(name: string, appliesTo: string, category: string, field: string, rule: string, value: string,
               template: string, budget: string, approve: boolean) {
    const newRuleObject = {
      name: name,
      appliesTo: appliesTo,
      category: category,
      field: field,
      rule: rule,
      value: value,
      template: template,
      budget: budget,
      approve: approve
    }
    let storedRules = localStorage.getItem('automationRules');
    let rulesArray = [];
    if (storedRules) {
      rulesArray = JSON.parse(storedRules);
    }
    rulesArray.push(newRuleObject)
    localStorage.setItem('automationRules', JSON.stringify(rulesArray));
  }
}
