import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@services/auth.service';
// import { AuthService } from '@services/auth.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-profile-panel',
  templateUrl: './profile-panel.component.html',
  styleUrl: './profile-panel.component.scss'
})
export class ProfilePanelComponent {
  @Input() profilePanel:any = ''
  @Input() type:any = ''


  private authService = inject(AuthService);

  constructor(
    private  _router:Router,
    private messageService: MessageService,
  ){

  }
  ngOnInit(): void {
  }

  logOut(){
    this.authService.logOut();
    this.messageService.add({
      severity: 'success',
      summary: 'Logout Successful',
      detail: 'You have successfully logged out.',
      life: 1000
    });
    setTimeout(() => {
      if(this.type == 'header'){
        this._router.navigate(['/home'])
      }
    }, 500);


  }

  openInNewTab(route: string) {
    const url = this._router.serializeUrl(this._router.createUrlTree([route]));
    window.open(url, '_blank');
  }
}
