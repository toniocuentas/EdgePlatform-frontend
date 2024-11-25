import {Component, OnInit} from '@angular/core';
import {AutomationService} from "@services/automation.service";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  isComingSoon: boolean = false;
  guideKeys:any =[
    {icon:'pi pi-eye', label:'View Logs'},
    {icon:'pi pi-pencil', label:'Edit'},
    {icon:'pi pi-circle-off', label:'Active/Inactive'},
  ];
  rulesEntries: any = []

  constructor( private automationService: AutomationService) {
  }

  ngOnInit() {
    this.rulesEntries = this.automationService.getRules();
  }

  backFromComingSoon() {
    // this.isComingSoon = false;
  }

}
