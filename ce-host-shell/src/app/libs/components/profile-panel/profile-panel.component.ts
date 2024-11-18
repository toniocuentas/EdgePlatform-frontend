import { Component, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { MessageService, OverlayService } from 'primeng/api';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
  selector: 'app-profile-panel',
  templateUrl: './profile-panel.component.html',
  styleUrl: './profile-panel.component.scss'
})
export class ProfilePanelComponent {
  @Input() profilePanel:any = ''
  @Input() type:any = ''
  @Input() menu:any = ''
  constructor(
    private  _router:Router,
    private messageService: MessageService,  
    private httpAuth:AuthService ,

  ){

  }
  ngOnInit(): void {

    
  }


  logOut() {
    localStorage.removeItem('userlogin');
    this.messageService.add({
      severity: 'success',
      summary: 'Logout Successful',
      detail: 'You have successfully logged out.'
    });
    setTimeout(() => {
      this.httpAuth.logOut(false);
      this._router.navigate(['/home']);
    }, 1000);
  }
  

  navigateToComingSoon(){
   this.menu.hide()
    this._router.navigate(['/coming-soon'])
  }

  openInNewTab(route: string) {
    const url = this._router.serializeUrl(this._router.createUrlTree([route]));
    window.open(url, '_blank');
    this.menu.hide()
  }
}
