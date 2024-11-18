import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-automation-table',
  templateUrl: './automation-table.component.html',
  styleUrl: './automation-table.component.scss'
})
export class AutomationTableComponent {
  tableColumns = [
    { field: 'ruleName', header: 'Rule Name' },
    { field: 'status', header: 'Status' },
    { field: 'lastRun', header: 'Last Run' },
    { field: 'createdBy', header: 'Created By' },
    { field: 'state', header: 'State' },
  ];
  @Input() tableData: any[] = [];
}
