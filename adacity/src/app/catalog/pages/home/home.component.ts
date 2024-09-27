import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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
  isAddEasyOrderVisible: boolean = false;
  orderTemplates: any;
  selectedOrderTemplate: any;
  isFromAddMoreListing:boolean = false;
  easyOrderList: any;
  guideKeys: any = [{ icon: 'pi pi-pencil', label: 'Edit Item' }, { icon: 'pi pi-plus', label: 'Create Order' }];
  tableColumns = [
    { field: 'agentName', header: 'Agent Name' },
    { field: 'address', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
  ];
  easyOrderColumns = [
    { field: 'agentName', header: 'Agent Name' },
    { field: 'address', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
  ];
  constructor(private _router: Router, private _route:ActivatedRoute) { }
  ngOnInit() {
    this._route.queryParams
    .subscribe((params: any) => {
      this.isFromAddMoreListing = !!params?.isFromAddMoreListing;
    });
    this.items = [
      { label: 'Real Estate Listing', icon: '' },
      { label: 'Real Estate Agent', icon: '' },
      { label: 'Real State Team', icon: '' },
      { label: 'Broker', icon: '' },
      { label: 'Office', icon: '' }
    ];
    this.activeItem = this.items[0];
    this.products = [
      {
        agentName: 'Jennifer Moehsmer',
        address: '207 Poplar Street',
        city: 'Marble Hill',
        price: 134900,
      },
      {
        agentName: 'Jacob Fish',
        address: '306 Julies Drive',
        city: 'Jackson',
        price: 200000,
      },
      {
        agentName: 'Chris Cole',
        address: '1224 W Cape Rock Dr',
        city: 'Cape Girardeau',
        price: 70000,
      },
      {
        agentName: 'Kathi Fish',
        address: 'Lot 2 Deer Crest',
        city: 'Marble Hill',
        price: 360000,
      },
      {
        agentName: 'Debra Martin',
        address: '953 E Rodney Drive',
        city: 'Cape Girardeau',
        price: 170000,
      }
    ];
    
    this.orderTemplates = [
      { name: 'Real Estate Listing - Youtube only', code: 'T1' },
      // { name: 'Template 2', code: 'T2' }
    ];
    this.easyOrderList = [
      { address: 'Test Address 1', city: 'Test City 1', price: 1, client: 'Test Client 1' },
      { address: 'Test Address 2', city: 'Test City 2', price: 2, client: 'Test Client 2' },
      { address: 'Test Address 3', city: 'Test City 3', price: 3, client: 'Test Client 3' },
      { address: 'Test Address 4', city: 'Test City 4', price: 4, client: 'Test Client 4' }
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

  onSelectRow($event: any) {
    this._router.navigate(['/adacity/catalog/review-order']);
  }

  onClickAddIcon() {
    this._router.navigate(['/adacity/active-orders/home'], { queryParams: { isFromAddIcon: true } });
  }
  onClickEdit() {
    this.showAddListingDialog();
  }
  handleCTAClick(){
    if(this.isFromAddMoreListing){
      this.isAddEasyOrderVisible = true;
    }
    else{
      this.showAddListingDialog();
    }
  }

  gotoReviewOrder(){
    this._router.navigate(['/adacity/catalog/review-order'],{queryParams:{isFromAddMore:true}})
  }
}
