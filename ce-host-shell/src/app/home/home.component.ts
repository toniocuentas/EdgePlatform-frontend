import { ChangeDetectorRef, Component, inject, ViewChild } from '@angular/core';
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

  private authService = inject(AuthService);
  constructor(
  ) {
    this.icons = [
      { iconClass: 'pi pi-home', label: 'Home' },
      { iconClass: 'pi pi-calendar', label: 'Calendar' },
      { iconClass: 'pi pi-envelope', label: 'Mail' },
    ];
    this.historyList = [
    ]

    this.authService.autoLogin()
  }  
}
