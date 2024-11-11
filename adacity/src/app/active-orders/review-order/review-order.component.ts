import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { MenuItem, MessageService } from 'primeng/api';
import { every } from 'rxjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-review-order',
  templateUrl: './review-order.component.html',
  styleUrl: './review-order.component.scss'
})
export class ReviewOrderComponent implements OnInit{
  confirmOrder!:FormGroup
  payment: any;
  selectedPayment:any = null
  adList:any
  activeAdItem:any;
  showStats:boolean = false;
  isPaymentModalVisible:boolean = false;
  isReOrderModalVisible:boolean = false;
  isFromSync:boolean = false;
  isViewSingleOrder:boolean = false;
  disclaimer:string = "";
  selectedPayMethod:any;
  platformList:any;
  activePlatformItem:any;
  items: MenuItem[] | undefined;
  activeItem: any;
  newOrderData:any
  billingCard:any
  payMethodsList:any
  budget: any[] = [
    { name: '$250' },
    { name: '$350' },
    { name: '$450' },
    { name: '$550' }
  ];
  // payMethodsList = [
  //   { name: 'Visa', code: 'Cat1' },
  //   { name: 'Mastercard', code: 'Cat2' },
  //   { name: 'Paypal ', code: 'Cat3' }
  // ];

  constructor(
    private _route:ActivatedRoute,
    private _router:Router,
    private _location: Location,
    private fb:FormBuilder,
    private messageService:MessageService
    ) {
    this.adList = [{ label: '1408, Main Street Scott City, MO, 1700292289', icon: '' }];
    this.activeAdItem = this.adList[0];
    // this.selectedPayMethod = this.payMethodsList[0];
    this.adList = [{ label: '1408, Main Street Scott City, MO, 1700292289', icon: '' }];
    this.activeAdItem = this.adList[0];
    this.platformList = [{ label: 'Youtube', icon: 'pi pi-youtube' }];
    this.activePlatformItem = this.platformList[0];
  }
  ngOnInit(): void {
    this._route.queryParams
    .subscribe((params: any) => {
        this.isFromSync = !!params?.isFromSync;
        this.isViewSingleOrder = !!params?.isViewSingleOrder;
        if(this.isViewSingleOrder){
          this.disclaimer = 'These stats are approximations and not a guarantee.';
        }
        else{
          this.disclaimer = 'This is not the final content and assets, we might adjust them for better results.';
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
            {
              label: 'Ad-5',
              clicks: 600,
              views: 300,
              impressions: 5000,
              dateRange: '01/01/2024 - 01/15/2024',
              bugdetAmount:'$250'
            }
            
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
     
      
    ];
    
 
    this.activeItem = this.items[0];
    const newOrderData = localStorage.getItem('Review Order');
    this.newOrderData = newOrderData ? JSON.parse(newOrderData) : [];
    this.adList = this.newOrderData?.addList
    this.activeAdItem = this.adList[0];
    this.confirmOrder = this.fb.group({
      checkDisclimer: [false, Validators.requiredTrue], 
    });
  }



  showPaymentMethodModal(){
    this.payMethodsList = JSON.parse(localStorage.getItem('paymentMethod') || 'null');
    this.selectedPayMethod = this.payMethodsList.find((paymentMethod: { isPrimary: boolean; }) => paymentMethod.isPrimary === true);
    this.payment =this.payMethodsList.find((paymentMethod: { isPrimary: boolean; }) => paymentMethod.isPrimary === true);
    this.isPaymentModalVisible = true;
  }
  onChange($event:any){
  this.selectedPayMethod = $event.value

  }

  toggleContent(){
    this.showStats = !this.showStats;
  }
  
  reOrderItem(){
    this.isReOrderModalVisible = true;
  }
  backAddNewOrder(){
    this._location.back()
  }
  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;
  }

  getFormattedDate(): string {
    const date = new Date();
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear().toString().slice(-2);
    return `${day} ${month} ${year}`;
  }
  confirmNewOrder(){
    const orders = JSON.parse(localStorage.getItem('New Order') || '[]');
    const orderIndex = orders.findIndex((order: any) => order.orderId === this.newOrderData?.orderId);
    if (orderIndex !== -1) {
      const orderPaymentObj = {
        OrderId: this.newOrderData?.orderId,
        Date: this.getFormattedDate(),
        PaymentMethod: this.selectedPayMethod?.name,
        CardNumber: this.selectedPayMethod?.cardNumber,
        CardHolderName: this.selectedPayMethod?.nameOnCard,
        TotalAmount: this.newOrderData?.price
      };
    
      orders[orderIndex].isActive = true;
      orders[orderIndex].isInProgress = false;
      orders[orderIndex].status = '<span class="badge bg-warning">Submitted</span>';
      orders[orderIndex].orderPayment = orderPaymentObj;
      localStorage.setItem('New Order', JSON.stringify(orders));
      new Promise((resolve) => {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Order has been submitted successfully.' });
        setTimeout(() => resolve(true), 1000); 
      }).then(() => {
        localStorage.removeItem('Review Order');
        this._router.navigate(['/adacity/active-orders/home'], { queryParams: { type: 2 } });
      });
     
    } else {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Order not found' });
    }
    

    
  }
 
  


  // <span class="badge bg-warning">Submitted</span>
}
