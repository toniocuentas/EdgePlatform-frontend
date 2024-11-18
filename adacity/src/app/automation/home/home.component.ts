import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  isComingSoon: boolean = false;
  guideKeys:any =[
    {icon:'pi pi-eye', label:'View Logs'},
    {icon:'pi pi-pencil', label:'Edit'},
    {icon:'pi pi-circle-off', label:'Active/Inactive'},
  ];
  rulesEntries: any = [
    {
      "ruleName": "Automation Rule 1",
      "status": "Live Now",
      "lastRun": "01 Mar 23",
      "createdBy": "MARBELL",
      "state": true
    },
    {
      "ruleName": "Automation Rule 2",
      "status": "Pending",
      "lastRun": "02 Mar 23",
      "createdBy": "JONATHAN",
      "state": false
    },
    {
      "ruleName": "Automation Rule 3",
      "status": "Live Now",
      "lastRun": "03 Mar 23",
      "createdBy": "SOPHIA",
      "state": false
    },
    {
      "ruleName": "Automation Rule 4",
      "status": "Pending",
      "lastRun": "04 Mar 23",
      "createdBy": "MICHAEL",
      "state": false
    },
    {
      "ruleName": "Automation Rule 5",
      "status": "Live Now",
      "lastRun": "05 Mar 23",
      "createdBy": "EMILY",
      "state": true
    },
    {
      "ruleName": "Automation Rule 6",
      "status": "Pending",
      "lastRun": "06 Mar 23",
      "createdBy": "CHRISTOPHER",
      "state": false
    },
    {
      "ruleName": "Automation Rule 7",
      "status": "Live Now",
      "lastRun": "07 Mar 23",
      "createdBy": "ISABELLA",
      "state": true
    },
    {
      "ruleName": "Automation Rule 8",
      "status": "Pending",
      "lastRun": "08 Mar 23",
      "createdBy": "MATTHEW",
      "state": false
    },
    {
      "ruleName": "Automation Rule 9",
      "status": "Live Now",
      "lastRun": "09 Mar 23",
      "createdBy": "OLIVIA",
      "state": true
    },
    {
      "ruleName": "Automation Rule 10",
      "status": "Pending",
      "lastRun": "10 Mar 23",
      "createdBy": "DAVID",
      "state": false
    },
    {
      "ruleName": "Automation Rule 11",
      "status": "Live Now",
      "lastRun": "11 Mar 23",
      "createdBy": "AVA",
      "state": true
    },
    {
      "ruleName": "Automation Rule 12",
      "status": "Pending",
      "lastRun": "12 Mar 23",
      "createdBy": "JAMES",
      "state": false
    },
    {
      "ruleName": "Automation Rule 13",
      "status": "Live Now",
      "lastRun": "13 Mar 23",
      "createdBy": "CHARLOTTE",
      "state": true
    },
    {
      "ruleName": "Automation Rule 14",
      "status": "Pending",
      "lastRun": "14 Mar 23",
      "createdBy": "BENJAMIN",
      "state": false
    },
    {
      "ruleName": "Automation Rule 15",
      "status": "Live Now",
      "lastRun": "15 Mar 23",
      "createdBy": "AMELIA",
      "state": true
    },
    {
      "ruleName": "Automation Rule 16",
      "status": "Pending",
      "lastRun": "16 Mar 23",
      "createdBy": "LUCAS",
      "state": false
    },
    {
      "ruleName": "Automation Rule 17",
      "status": "Live Now",
      "lastRun": "17 Mar 23",
      "createdBy": "MIA",
      "state": true
    },
    {
      "ruleName": "Automation Rule 18",
      "status": "Pending",
      "lastRun": "18 Mar 23",
      "createdBy": "ALEXANDER",
      "state": false
    },
    {
      "ruleName": "Automation Rule 19",
      "status": "Live Now",
      "lastRun": "19 Mar 23",
      "createdBy": "HARPER",
      "state": true
    }
  ]

  backFromComingSoon() {
    // this.isComingSoon = false;
  }
}
