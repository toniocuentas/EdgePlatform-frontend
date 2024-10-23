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
  activeIndex: number = 0;
  filteredProducts: any[] = [];
  products: any;
  isAddEasyOrderVisible: boolean = false;
  isDetailsVisible: boolean = false;
  isStartNewOrderMenu: boolean = false;
  isComingSoon: boolean = false;
  selectedOrderTemplate: any;
  easyOrderList: any;
  items: MenuItem[] | undefined;
  activeItem: any;
  budget: any[] = [
    { name: '$250' },
    { name: '$350' },
    { name: '$450' },
    { name: '$550' }
  ];
  orderstabs:any[] = [
    { count: 4, status: 'InProgress Orders' },
    { count: 4, status: 'Active Orders' },
    { count: 4, status: 'Completed Orders' }
  ];
  
  guideKeys:any =[{icon:'pi pi-eye', label:'View'},
  {icon:'pi pi-window-maximize', label:'Extend Order'},
  {icon:'pi pi-sync', label:'Rerun Order'}];
  tableColumns = [
    { field: 'platforms', header: 'Platforms' },
    { field: 'address', header: 'Address' },
    { field: 'date', header: 'Date' },
    { field: 'status', header: 'Status' },
    { field: 'modified', header: 'Modified' },
  ];

  expandtableColumns = [
    { field: 'address', header: 'Address' },
    { field: 'status', header: 'Status' },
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
  constructor(private _router:Router,private _route: ActivatedRoute, ){
   
  }
  ngOnInit() {
    this.products = [
      {id: 1, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Main Street Scott City, MO', date: '03 Jan 22 - 14 Jan 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'John Doe - 8/23/2024', isComplete: false, isActive: true, isInProgress: false },
      {id: 2, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Elm Street New York, NY', date: '15 Jan 22 - 29 Jan 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Jane Smith - 9/14/2024', isComplete: true, isActive: false, isInProgress: false },
      {id: 3, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Oak Street Springfield, IL', date: '01 Feb 22 - 12 Feb 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Alice Cooper - 7/19/2024', isComplete: false, isActive: false, isInProgress: true },
      {id: 4, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Cedar Street Houston, TX', date: '05 Mar 22 - 16 Mar 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Bob Marley - 10/05/2024', isComplete: false, isActive: true, isInProgress: false },
      {id: 5, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Pine Street Boston, MA', date: '21 Mar 22 - 02 Apr 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Tom Cruise - 9/25/2024', isComplete: true, isActive: false, isInProgress: false },
      {id: 6, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Birch Street Los Angeles, CA', date: '10 Apr 22 - 20 Apr 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Will Smith - 8/12/2024', isComplete: false, isActive: false, isInProgress: true },
      {id: 7, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Maple Street Seattle, WA', date: '05 May 22 - 18 May 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Emma Stone - 9/10/2024', isComplete: false, isActive: true, isInProgress: false },
      {id: 8, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Sycamore Street Miami, FL', date: '01 Jun 22 - 15 Jun 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Chris Pratt - 7/27/2024', isComplete: true, isActive: false, isInProgress: false },
      {id: 9, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Walnut Street Dallas, TX', date: '10 Jul 22 - 25 Jul 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Scarlett Johansson - 6/15/2024', isComplete: false, isActive: false, isInProgress: true },
      {id: 10, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Poplar Street Phoenix, AZ', date: '15 Aug 22 - 30 Aug 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Robert Downey - 8/09/2024', isComplete: false, isActive: true, isInProgress: false },
      {id: 11, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Chestnut Street Denver, CO', date: '02 Sep 22 - 12 Sep 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Chris Hemsworth - 8/01/2024', isComplete: true, isActive: false, isInProgress: false },
      {id: 12, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Ash Street Austin, TX', date: '05 Oct 22 - 15 Oct 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Ryan Reynolds - 9/11/2024', isComplete: false, isActive: false, isInProgress: true },
      {id: 13, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Willow Street Las Vegas, NV', date: '07 Nov 22 - 17 Nov 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Hugh Jackman - 10/02/2024', isComplete: false, isActive: true, isInProgress: false },
      {id: 14, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Fir Street San Francisco, CA', date: '05 Dec 22 - 15 Dec 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Zoe Saldana - 10/15/2024', isComplete: true, isActive: false, isInProgress: false },
      {id: 15, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Juniper Street Orlando, FL', date: '01 Jan 23 - 11 Jan 23', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Mark Ruffalo - 11/22/2024', isComplete: false, isActive: false, isInProgress: true },
      {id: 16, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Magnolia Street Chicago, IL', date: '12 Feb 23 - 22 Feb 23', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Zendaya - 11/05/2024', isComplete: false, isActive: true, isInProgress: false },
      {id: 17, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Hickory Street Atlanta, GA', date: '01 Mar 23 - 12 Mar 23', status: '<span class="badge bg-success">Completed</span>', modified: 'Gal Gadot - 12/03/2024', isComplete: true, isActive: false, isInProgress: false },
      {id: 18, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Maple Street San Diego, CA', date: '15 Apr 23 - 25 Apr 23', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Henry Cavill - 12/15/2024', isComplete: false, isActive: false, isInProgress: true },
      {id: 19, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Cherry Street Columbus, OH', date: '10 May 23 - 20 May 23', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Emily Blunt - 1/01/2024', isComplete: false, isActive: true, isInProgress: false },
      {id: 20, platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Linden Street Philadelphia, PA', date: '01 Jun 23 - 10 Jun 23', status: '<span class="badge bg-success">Completed</span>', modified: 'John Krasinski - 1/15/2024', isComplete: true, isActive: false, isInProgress: false }
    ];
    
    this.updateTabCounts();
    this.setActiveTab(this.activeIndex);
    const skipChoice = sessionStorage.getItem('skipAddOrder');
    this.isSkipped = skipChoice === 'true';
    this._route.queryParams
    .subscribe((params: any) => {
      if(!!params?.isFromAddIcon){
        this.showStartNewOrderMenuDialog();
      }
    });

    
    this.items = [
      {
        label: 'Youtube',
        icon:'pi pi-youtube',
        data:[
            {
              label: 'Ad-1',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
            {
              label: 'Ad-2',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
            {
              label: 'Ad-3',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
            {
              label: 'Ad-4',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
           
            
        ]
      
      },
      {
        label: 'Facebook',
        icon:'pi pi-facebook',
        data:[
            {
              label: 'Ad-1',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
            {
              label: 'Ad-2',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
            {
              label: 'Ad-3',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },

            
        ]
      
      },

      {
        label: 'Instagram',
        icon:'pi pi-instagram',
        data:[
            {
              label: 'Ad-1',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
            {
              label: 'Ad-2',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            },
          
            
        ]
      
      },
     
      
    ];
    
 
    this.activeItem = this.items[0];



  }


  
  setActiveTab(index: number): void {
    this.activeIndex = index;

    if (!this.products || !Array.isArray(this.products)) {
      this.filteredProducts = [];
      return;
    }

    switch (index) {
      case 2:
        this.filteredProducts = this.products.filter(product => product.isComplete);
        break;
      case 1:
        this.filteredProducts = this.products.filter(product => product.isActive && !product.isComplete);
        break;
      default:
        this.filteredProducts = this.products.filter(product => product.isInProgress && !product.isComplete);
        break;
    }

    this.updateTabCounts();
  }

  updateTabCounts(): void {
    if (!this.products || !Array.isArray(this.products)) {
      this.orderstabs.forEach(tab => tab.count = 0);
      return;
    }

    this.orderstabs[0].count = this.products.filter(product => product.isInProgress && !product.isComplete).length;
    this.orderstabs[1].count = this.products.filter(product => product.isActive && !product.isComplete).length;
    this.orderstabs[2].count = this.products.filter(product => product.isComplete).length;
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
    this.isDetailsVisible = false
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
