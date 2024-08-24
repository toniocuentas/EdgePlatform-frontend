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
  constructor() {
    this.items = [
      { label: 'Home', icon: 'pi pi-home', active: true },
      { label: 'Transactions', icon: 'pi pi-chart-line', active: false },
      { label: 'Products', icon: 'pi pi-list', active: false },
      { label: 'Messages', icon: 'pi pi-inbox', active: false }
    ];
    this.activeItem = this.items[0];
    this.icons = [
      { iconClass: 'pi pi-home', label: 'Home' },
      { iconClass: 'pi pi-calendar', label: 'Calendar' },
      { iconClass: 'pi pi-envelope', label: 'Mail' },
    ];
    this.historyList = [
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
      { icon: 'pi pi-prime', title: 'Prime', anchorLink: 'https://primeng.org/icons' },
    ]
  }

  toggleMenu() {
    this.menuShow = !this.menuShow;
  }
}
