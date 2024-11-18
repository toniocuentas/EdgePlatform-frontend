import { Component, Input, ViewChild } from '@angular/core';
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
  loginUserData:any = ''
  items:any
  activeItem: any;
  homeTab:any
  @Input()type:any
  showLoginDialog: boolean = false;
  @ViewChild('profile', { static: false }) profile!: OverlayPanel;
  @ViewChild('menu', { static: false }) menu!: OverlayPanel;
  
  constructor(private _router: Router ,  private httpAuth:AuthService,) {
    this.items = [
      //{ label: 'About', route: '/about-us' },
      { label: 'Privacy Policy', route: '/privacy-policy' },
      { label: 'Terms & Conditions', route: '/terms-conditions' },
    ];
  


    const userLoginData = localStorage.getItem("userlogin");
    this.loginUserData = userLoginData ? JSON.parse(userLoginData) : null;
    this.httpAuth.loginUser$.subscribe((response) => {
      if(response == true){
        this.showLoginDialog = false;
        const userLoginData = localStorage.getItem("userlogin");
        this.loginUserData = userLoginData ? JSON.parse(userLoginData) : null;
      }else if  (response == false){
        this.loginUserData = null
        this.profile.hide();
      }
   });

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
