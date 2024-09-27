import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  items: any;
  icons: any;
  activeItem: any;
  historyList: any;
  menuShow: boolean = false;
  showLoginDialog: boolean = false;
  isComingSoon: boolean = false;
  constructor() {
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
  }

  toggleMenu() {
    this.menuShow = !this.menuShow;
  }

  openLoginDialog(){
    this.showLoginDialog = true;
  }

  navigateToComingSoon(){
    this.isComingSoon = true;
    this.menuShow = false;
  }
  backtoHome(){
    this.isComingSoon = false;
    this.menuShow = false;
  }
}
