import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  items: MenuItem[] | undefined;
  activeItem: MenuItem | undefined;
  products: any;
  isAddListingVisible: boolean = false;
  isAddEasyOrderVisible: boolean = true;
  orderTemplates: any;
  selectedOrderTemplate: any;
  easyOrderList: any;
  tableColumns = [
    { field: 'address', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
    { field: 'client', header: 'Client' },
    { field: 'actions', header: 'Actions' },
  ];
  ngOnInit() {
    this.items = [
      { label: 'Real Estate Listing', icon: '' },
      { label: 'Real Estate Agent', icon: '' },
      { label: 'Real State Team', icon: '' },
      { label: 'Broker', icon: '' },
      { label: 'Office', icon: '' }
    ];
    this.activeItem = this.items[0];
    this.products = [
      { address: 'Test Address 1', city: 'Test City 1', price: 1, client: 'Test Client 1', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 2', city: 'Test City 2', price: 2, client: 'Test Client 2', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 3', city: 'Test City 3', price: 3, client: 'Test Client 3', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 4', city: 'Test City 4', price: 4, client: 'Test Client 4', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 5', city: 'Test City 5', price: 5, client: 'Test Client 5', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 6', city: 'Test City 6', price: 6, client: 'Test Client 6', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 7', city: 'Test City 7', price: 7, client: 'Test Client 7', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 8', city: 'Test City 8', price: 8, client: 'Test Client 8', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 9', city: 'Test City 9', price: 9, client: 'Test Client 9', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 10', city: 'Test City 10', price: 10, client: 'Test Client 10', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 11', city: 'Test City 11', price: 11, client: 'Test Client 11', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 12', city: 'Test City 12', price: 12, client: 'Test Client 12', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 13', city: 'Test City 13', price: 13, client: 'Test Client 13', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 14', city: 'Test City 14', price: 14, client: 'Test Client 14', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 15', city: 'Test City 15', price: 15, client: 'Test Client 15', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 1', city: 'Test City 1', price: 1, client: 'Test Client 1', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 2', city: 'Test City 2', price: 2, client: 'Test Client 2', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 3', city: 'Test City 3', price: 3, client: 'Test Client 3', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 4', city: 'Test City 4', price: 4, client: 'Test Client 4', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 5', city: 'Test City 5', price: 5, client: 'Test Client 5', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 6', city: 'Test City 6', price: 6, client: 'Test Client 6', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 7', city: 'Test City 7', price: 7, client: 'Test Client 7', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 8', city: 'Test City 8', price: 8, client: 'Test Client 8', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 9', city: 'Test City 9', price: 9, client: 'Test Client 9', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 10', city: 'Test City 10', price: 10, client: 'Test Client 10', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 11', city: 'Test City 11', price: 11, client: 'Test Client 11', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 12', city: 'Test City 12', price: 12, client: 'Test Client 12', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 13', city: 'Test City 13', price: 13, client: 'Test Client 13', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 14', city: 'Test City 14', price: 14, client: 'Test Client 14', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 15', city: 'Test City 15', price: 15, client: 'Test Client 15', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 1', city: 'Test City 1', price: 1, client: 'Test Client 1', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 2', city: 'Test City 2', price: 2, client: 'Test Client 2', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 3', city: 'Test City 3', price: 3, client: 'Test Client 3', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 4', city: 'Test City 4', price: 4, client: 'Test Client 4', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 5', city: 'Test City 5', price: 5, client: 'Test Client 5', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 6', city: 'Test City 6', price: 6, client: 'Test Client 6', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 7', city: 'Test City 7', price: 7, client: 'Test Client 7', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 8', city: 'Test City 8', price: 8, client: 'Test Client 8', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 9', city: 'Test City 9', price: 9, client: 'Test Client 9', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 10', city: 'Test City 10', price: 10, client: 'Test Client 10', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 11', city: 'Test City 11', price: 11, client: 'Test Client 11', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 12', city: 'Test City 12', price: 12, client: 'Test Client 12', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 13', city: 'Test City 13', price: 13, client: 'Test Client 13', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 14', city: 'Test City 14', price: 14, client: 'Test Client 14', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
      { address: 'Test Address 15', city: 'Test City 15', price: 15, client: 'Test Client 15', actions:'<i class="text-primary pi pi-pencil mx-2"></i><i class="text-primary pi pi-plus mx-2"></i>' },
    ];
    this.orderTemplates = [
      { name: 'Template 1', code: 'T1' },
      { name: 'Template 2', code: 'T2' }
    ];
    this.easyOrderList = [
      { code: '1', address: 'Test Address 1', city: 'Test City 1', price: 1, client: 'Test Client 1' },
      { code: '2', address: 'Test Address 2', city: 'Test City 2', price: 2, client: 'Test Client 2' },
      { code: '3', address: 'Test Address 3', city: 'Test City 3', price: 3, client: 'Test Client 3' },
      { code: '4', address: 'Test Address 4', city: 'Test City 4', price: 4, client: 'Test Client 4' }
    ];

  }

  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;
  }

  showAddListingDialog() {
    this.isAddListingVisible = true;
  }
  showAddEasyOrderDialog() {
    this.isAddEasyOrderVisible = true;
  }
}
