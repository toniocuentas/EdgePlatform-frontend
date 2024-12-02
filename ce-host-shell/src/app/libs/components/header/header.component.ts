import { Component, effect, inject, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() title: string = '';
  @Input() link: string = '';
  items:any
  activeItem: any;
  homeTab:any
  @Input()type:any
  showLoginDialog: boolean = false;
  @ViewChild('profile', { static: false }) profile!: OverlayPanel;
  @ViewChild('menu', { static: false }) menu!: OverlayPanel;
  
  private authService = inject(AuthService)
  isLoggedIn = this.authService.isLoggedIn

  constructor(private _router: Router ,  private httpAuth:AuthService,) {
    this.items = [
      //{ label: 'About', route: '/about-us' },
      { label: 'Privacy Policy', route: '/privacy-policy' },
      { label: 'Terms & Conditions', route: '/terms-conditions' },
    ];
  
    effect(() => {
      if (this.authService.isLoggedIn()) {
        this.showLoginDialog = false
      } else {
        this.profile.hide();
      }
    })
   }

  onChangeMenu($event: any) {
    if ($event?.value?.name == 'Settings') {
      this._router.navigate(['/account/account-setting']);
    }
  }

  onTabChange(item: any) {
  
    const url = item.route
    this._router.navigate([url]);
  }

  openLoginDialog(){
    this.showLoginDialog = true;
  }

  
}
