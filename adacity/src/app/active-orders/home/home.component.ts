import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  isSkipped: boolean = false;
  products: any;
  isAddEasyOrderVisible: boolean = false;
  isDetailsVisible: boolean = false;
  isStartNewOrderMenu: boolean = false;
  isComingSoon: boolean = false;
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
    { name: 'Real Estate Listing - Youtube only', code: 'T1' },
    // { name: 'Template 2', code: 'T2' }
  ];
  easyOrderColumns = [
    { field: 'agent', header: 'Agent Name' },
    { field: 'agent', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
  ];
  constructor(private _router:Router,private _route: ActivatedRoute, ){}
  ngOnInit() {
    const skipChoice = sessionStorage.getItem('skipAddOrder');
    this.isSkipped = skipChoice === 'true';
    this._route.queryParams
    .subscribe((params: any) => {
      if(!!params?.isFromAddIcon){
        this.showStartNewOrderMenuDialog();
      }
    });
    this.products = [
      { platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Main Street Scott City, MO', date: '03 Feb 22 - 14 Feb 22', status: '<span class="badge bg-warning">Submitted</span>', modified:'Marlbell - 8/23/2024', isComplete:false},
      { platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Main Street Scott City, MO', date: '03 Feb 22 - 14 Feb 22', status: '<span class="badge bg-warning">Completed</span>', modified:'Marlbell - 8/23/2024',isComplete:true}
    ];
    this.items = [
      { label: 'Ad-1', icon: '' },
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
    const skipChoice = sessionStorage.getItem('skipAddOrder');
    if(skipChoice == 'skip'){
      this.isStartNewOrderMenu = false;
      this._router.navigate(['adacity/active-orders/add-new-order']);
    }else{
    this.isStartNewOrderMenu = true;
    }
  }
  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;
  }
  onSelectRow($event:any){
    this.showDetailsDialog();
  }
  onClickViewIcon(){
    this._router.navigate(['/adacity/active-orders/review-order'],{queryParams:{isViewSingleOrder:true}});
  }
  onClickSync(){
    this._router.navigate(['/adacity/active-orders/review-order'], {queryParams:{isFromSync:true}});
  }
  onClickUseWebsite(){
    this.isComingSoon = true;
  }
  backFromComingSoon(){
    this.isComingSoon = false;
  }

  gotoAddMoreListing(){
    this._router.navigate(['/adacity/catalog/home'],{queryParams:{isFromAddMoreListing:true}})
  }
  handleSkipChange(event: any) {
    this.isSkipped = event.checked;
    sessionStorage.setItem('skipAddOrder', this.isSkipped.toString());
    if (this.isSkipped) {

    }
}
}
