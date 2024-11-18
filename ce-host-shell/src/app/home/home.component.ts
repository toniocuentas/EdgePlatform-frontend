import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { OverlayPanel } from 'primeng/overlaypanel';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  icons: any;
  historyList: any

  constructor(
  ) {
    this.icons = [
      { iconClass: 'pi pi-home', label: 'Home' },
      { iconClass: 'pi pi-calendar', label: 'Calendar' },
      { iconClass: 'pi pi-envelope', label: 'Mail' },
    ];
    this.historyList = [
    ]
   

  }

  
  
}
