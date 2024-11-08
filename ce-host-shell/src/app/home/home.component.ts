import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { OverlayPanel } from 'primeng/overlaypanel';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  items: any;
  icons: any;
  activeItem: any;
  historyList: any
  showLoginDialog: boolean = false;
  isComingSoon: boolean = false;
  loginUserData:any = ''
  @ViewChild('profile', { static: false }) profile!: OverlayPanel;
  profileMenu: any = [{ name: 'M.A. Bell', code: 'Bell' }, { name: 'Settings', code: 'ST' }];
  constructor(
    private httpAuth:AuthService,
    private _router:Router
  ) {
    this.items = [
      { label: 'About', },
      { label: 'Privacy', },
      // { label: 'Products', icon: 'pi pi-list', active: false },
      // { label: 'Messages', icon: 'pi pi-inbox', active: false }
    ];
    this.activeItem = this.items[0];
    this.icons = [
      { iconClass: 'pi pi-home', label: 'Home' },
      { iconClass: 'pi pi-calendar', label: 'Calendar' },
      { iconClass: 'pi pi-envelope', label: 'Mail' },
    ];
    this.historyList = [
      { icon: 'pi pi-prime', title: 'Lorem Ipsum',},
      { icon: 'pi pi-prime', title: 'Lorem Ipsum', },
      { icon: 'pi pi-prime', title: 'Lorem Ipsum', },
      { icon: 'pi pi-prime', title: 'Add Shortcut', },
    ]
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



  openLoginDialog(){
    this.showLoginDialog = true;
  }

  navigateToComingSoon(menu:any){
    menu.hide()
    this.isComingSoon = true;
  }
  backtoHome(){
    this.isComingSoon = false;

  }
  

  onChangeMenu($event: any) {
    if ($event?.value?.name == 'Settings') {
      this._router.navigate(['/account/account-setting']);
    }
  }
}
