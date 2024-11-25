import { Injectable } from '@angular/core';

// import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AutomationService {

  constructor() {
    this.fillMockData()
  }

  storeNewRule(name: string, appliesTo: string, category: string, field: string, rule: string, value: string,
               template: string, budget: string, approve: boolean) {
    let currentDate = new Date();
    let currentDateString = `${('0' + currentDate.getDate()).slice(-2)} ${currentDate.toLocaleString('default', { month: 'short' })} ${currentDate.getFullYear().toString().slice(-2)}`; //09 Mar 24 format
    const newRuleObject = {
      name: name,
      appliesTo: appliesTo,
      category: category,
      field: field,
      rule: rule,
      value: value,
      template: template,
      budget: budget,
      approve: approve,
      status: 'Live Now',
      state: true,
      date: currentDateString,
      createdBy: 'MARBELL'
    }
    let storedRules = localStorage.getItem('automationRules');
    let rulesArray = [];
    if (storedRules) {
      rulesArray = JSON.parse(storedRules);
    }
    rulesArray.push(newRuleObject)
    localStorage.setItem('automationRules', JSON.stringify(rulesArray));
  }
  getRules() {
    let storedRules = localStorage.getItem('automationRules');
    if (storedRules) {
      let rulesArray: any[] = JSON.parse(storedRules);
      return rulesArray;
    }
    return [];
  }
  getRuleById(id: number): any {
    let storedRules = localStorage.getItem('automationRules');
    if (storedRules) {
      let rulesArray: any[] = JSON.parse(storedRules);
      if (id > 0 && id <= rulesArray.length) {
        return rulesArray[id - 1];
      }
    }
    return null;
  }

  fillMockData() {
    const existingRules = localStorage.getItem('automationRules');
    if (!existingRules) {
      const mockRules = [ { "name": "R1", "appliesTo": { "name": "Me" }, "category": { "name": "Real State Listings" }, "field": { "name": "Field 2" }, "rule": { "name": "Equal Amount" }, "value": "12345", "template": { "name": "Order Template 1" }, "budget": "123456", "approve": true, "status": "Live Now", "state": true, "date": "24 nov 24", "createdBy": "MARBELL" }, { "name": "Rule Name 2", "appliesTo": { "name": "My Team" }, "category": { "name": "Real State Listings" }, "field": { "name": "Field 1" }, "rule": { "name": "Greater Amount" }, "value": "987", "template": { "name": "Order Template 3" }, "budget": "98765", "approve": true, "status": "Live Now", "state": true, "date": "24 nov 24", "createdBy": "MARBELL" } ];
      localStorage.setItem('automationRules', JSON.stringify(mockRules));
    }
  }
}
