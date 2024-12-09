import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { MenuItem, MessageService } from 'primeng/api';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoaderService } from '@services/loader.service';
import { ActiveOrderService } from '@services/active-order.service';
import { AlertService } from '@services/alert.service';
import { EMPTY, catchError, map } from 'rxjs';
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
  type:any = null
  OrderId:any
  extendOrder:boolean = false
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
    public loader:LoaderService,
    private http: ActiveOrderService,
    private alertMessage: AlertService
    ) {
    this.adList = [{ label: '1408, Main Street Scott City, MO, 1700292289', icon: ''},{ label: '1408, Main Street Scott City, MO, 1700292289', icon: '' }];
    this.activeAdItem = this.adList[0];
    this.platformList = [{ label: 'Youtube', icon: 'pi pi-youtube' }];
    this.activePlatformItem = this.platformList[0];
  }
  ngOnInit(): void {
    this._route.queryParams
    .subscribe((params: any) => {
        this.isFromSync = !!params?.isFromSync;
        this.isViewSingleOrder = !!params?.isViewSingleOrder;
        this.OrderId = params?.orderId
        this.type = params?.type;
        this.extendOrder = params?.extendOrder
        if (this.type == 0 || this.type == 1) {
          if(this.extendOrder == undefined){
            const orderId = params?.order ;
            const orders = JSON.parse(localStorage.getItem('New Order') || '[]');
            this.newOrderData = orders.find((order: { orderId: any; }) => order.orderId === orderId);
          }else{
               const reviewOrder = params?.order ? JSON.parse(params.order) : null;
          this.newOrderData = reviewOrder
          }
 
          if (this.newOrderData && this.newOrderData.platform && this.newOrderData.platform.length > 0) {
            this.adList = this.newOrderData.platform[0]?.addList || [];
            this.activeAdItem = this.adList.length > 0 ? this.adList[0] : null;
          }
 
      
        }else if (this.type == 2){
          if(this.extendOrder == undefined){
            const orderId = params?.order ;
            const orders = JSON.parse(localStorage.getItem('completeOrder') || '[]');
            this.newOrderData = orders.find((order: { orderId: any; }) => order.orderId === orderId);
          }else{
               const reviewOrder = params?.order ? JSON.parse(params.order) : null;
          this.newOrderData = reviewOrder
          }
 
          if (this.newOrderData && this.newOrderData.platform && this.newOrderData.platform.length > 0) {
            this.adList = this.newOrderData.platform[0]?.addList || [];
            this.activeAdItem = this.adList.length > 0 ? this.adList[0] : null;
          }
        }
        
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
    if(this.type == null){
      const newOrderData = localStorage.getItem('Review Order');
      this.newOrderData = newOrderData ? JSON.parse(newOrderData) : null;
      console.log(this.newOrderData)
      if (this.newOrderData && this.newOrderData.platform && this.newOrderData.platform.length > 0) {
        this.adList = this.newOrderData.platform[0]?.addList || [];
        this.activeAdItem = this.adList.length > 0 ? this.adList[0] : null;
      }
      
    }
    
    this.confirmOrder = this.fb.group({
      checkDisclimer: [false, Validators.requiredTrue]
    });
  }  
 
  showPaymentMethodModal(){
    this.payMethodsList = JSON.parse(localStorage.getItem('paymentMethod') || 'null');
    if(this.payMethodsList){
    this.selectedPayMethod = this.payMethodsList.find((paymentMethod: { isPrimary: boolean; }) => paymentMethod.isPrimary === true);
    this.payment =this.payMethodsList.find((paymentMethod: { isPrimary: boolean; }) => paymentMethod.isPrimary === true);
    this.isPaymentModalVisible = true;
    }
    else{
      this.alertMessage.showErrorMsg("Please add atleast one payment method.");
    }
  }
  onTabChange(event: any) {
    this.activeAdItem = event.item;
  }
 
  editOrder(){
    localStorage.setItem('Review Order', JSON.stringify(this.newOrderData))
    this._router.navigate(['/adacity/active-orders/edit-order'], { queryParams: { orderId: this.newOrderData.orderId } });
 
  }
 
  calculateTotalCost(): number {
    if (this.newOrderData?.platform?.length > 0 && this.newOrderData.platform[0]?.addList) {
      return this.newOrderData.platform[0].addList.reduce((total: number, item: { price: string | number }) => {
        let price = item.price;
        if (typeof price === 'string') {
          price = parseFloat(price.replace('$', '').replace(',', ''));
        } else if (typeof price === 'number') {
          price = price;
        }
        return total + price;
      }, 0);
    }
    return 0;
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
    if(this.type !=null){
      this._router.navigate(['/adacity/active-orders/home'], { queryParams: { type: this.type } });
    }else{
    this._location.back()
    }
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
 
 
  confirmNewOrder() {
     const  order = JSON.parse(localStorage.getItem('Review Order') || '[]');
     const addNewForm = JSON.parse(localStorage.getItem('addNewForm') || '[]');
    const formData = {
         dfAgentId: 0,
         orderId: parseInt(this.OrderId),
         listingId: addNewForm.itemCatalog.dfListingID,
         adCopy: addNewForm.marketingText,
         targetURL: addNewForm.targetUrl,
         adBudget:  '$'+ order.total.toString()
      
    }
    this.loader.start()
    this.http
      .createYtAd(formData)
      .pipe(
        map((response: any) => {
          this.loader.stop()
          if (response.isSuccess) {
            this.loader.stop()
            this.alertMessage.showSuccess(response)
               localStorage.removeItem('Review Order');
               localStorage.removeItem('listingForm');
               localStorage.removeItem('addNewForm');
            this._router.navigate(['/adacity/active-orders/home'])
          } else {
            this.alertMessage.showError(response)
          }
        }),
        catchError((err) => {
          this.loader.stop()
          this.alertMessage.showError(err)
          return EMPTY;
        })
      )
      .subscribe();

    // let orders: any[];
    // orders = JSON.parse(localStorage.getItem('New Order') || '[]');
    // if (this.extendOrder === false) {
      
    //   orders = [...orders];
    // } else {
    //   if (this.newOrderData) {
    //     const orderIndex = orders.findIndex((order: any) => order.orderId === this.newOrderData?.orderId);
    //     console.log(orderIndex);
    //     if (orderIndex !== -1) {
    //       // Update only orderPayment for existing orders
    //       const orderPaymentObj = {
    //         OrderId: this.newOrderData?.orderId,
    //         Date: this.getFormattedDate(),
    //         PaymentMethod: this.selectedPayMethod?.name,
    //         CardNumber: this.selectedPayMethod?.cardNumber,
    //         CardHolderName: this.selectedPayMethod?.nameOnCard,
    //         TotalAmount: this.newOrderData?.price
    //       };
      
    //       orders[orderIndex].orderPayment = orderPaymentObj;
    //     } else {
    //       // Set all properties, including status, only for new orders
    //       const newOrder = {
    //         ...this.newOrderData,
    //         isActive: true,
    //         isInProgress: false,
    //         isCompleted: false,
    //         status: '<span class="badge bg-warning">Submitted</span>',
    //         orderPayment: {
    //           OrderId: this.newOrderData?.orderId,
    //           Date: this.getFormattedDate(),
    //           PaymentMethod: this.selectedPayMethod?.name,
    //           CardNumber: this.selectedPayMethod?.cardNumber,
    //           CardHolderName: this.selectedPayMethod?.nameOnCard,
    //           TotalAmount: this.newOrderData?.price
    //         }
    //       };
    //       orders.push(newOrder);
    //     }
    //   }
      
    // }
 
    // this.loader.start();
    // localStorage.setItem('New Order', JSON.stringify(orders));
    // localStorage.removeItem('Review Order');
    // localStorage.removeItem('listingForm');
    // localStorage.removeItem('addNewForm');
  
    // new Promise((resolve) => {
    //   this.loader.stop();
    //   this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Order has been submitted successfully.' });
    //   setTimeout(() => resolve(true), 1000);
    // })
    // .then(() => {
    //   this._router.navigate(['/adacity/active-orders/home'], { queryParams: { type: 1 } });
    // });
  }
  
}