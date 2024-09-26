import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  products: any;
  isAddEasyOrderVisible: boolean = false;
  isDetailsVisible: boolean = false;
  isStartNewOrderMenu: boolean = false;
  selectedOrderTemplate: any;
  easyOrderList: any;
  items: MenuItem[] | undefined;
  activeItem: MenuItem | undefined;
  guideKeys:any =[{icon:'pi pi-eye', label:'View'},{icon:'pi pi-window-maximize', label:'Extend Order'},{icon:'pi pi-sync', label:'Rerun Order'}];
  tableColumns = [
    { field: 'platforms', header: 'Platforms' },
    { field: 'address', header: 'Address' },
    { field: 'date', header: 'Date' },
    { field: 'status', header: 'Status' },
    { field: 'modified', header: 'Modified' },
  ];
  orderTemplates = [
    { name: 'Template 1', code: 'T1' },
    { name: 'Template 2', code: 'T2' }
  ];
  easyOrderColumns = [
    { field: 'address', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
    { field: 'client', header: 'Client' },
  ];
  constructor(private _router:Router){}
  ngOnInit() {
    this.products = [
      { platforms: '<img class="icons-small mx-1" src="icons/facebook.png" alt="facebook"><img class="icons-small mx-1" src="icons/instagram.png" alt="facebook"><img class="icons-small mx-1" src="icons/youtube.png" alt="facebook">', address: 'Test Address 1', date: '03 Feb 22 - 14 Feb 22', status: '<span class="badge bg-warning">Submitted</span>', modified:'Marlbell - 8/23/2024'}
    ];

    this.items = [
      { label: 'Ad-1', icon: '' },
      { label: 'Ad-2', icon: '' },
      { label: 'Ad-3', icon: '' }
    ];
    this.activeItem = this.items[0];
  }

  showAddListingDialog() {
    this.isStartNewOrderMenu = false;
    this._router.navigate(['adacity/active-orders/add-new-order']);
  }
  showAddEasyOrderDialog() {
    this.isStartNewOrderMenu = false;
    this.isAddEasyOrderVisible = true;
  }
  showDetailsDialog() {
    this.isDetailsVisible = true;
  }
  showStartNewOrderMenuDialog() {
    this.isStartNewOrderMenu = true;
  }

  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;
  }
  onSelectRow($event:any){
    this.showDetailsDialog();
  }
}
