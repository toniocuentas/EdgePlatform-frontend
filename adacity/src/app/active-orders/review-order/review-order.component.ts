import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { MenuItem, MessageService } from 'primeng/api';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoaderService } from '@services/loader.service';
import { ActiveOrderService } from '@services/active-order.service';
import { AlertService } from '@services/alert.service';
import { EMPTY, catchError, map } from 'rxjs';
import {captureException as sentryCaptureException} from "@sentry/angular";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
  listingId:any
  checked: boolean = false;
  extendOrder:boolean = false
  isDisclaimerChecked:boolean = false

  budget: any[] = [
    { name: '$250' },
    { name: '$350' },
    { name: '$450' },
    { name: '$550' }
  ];
  private readonly destroyRef = inject(DestroyRef)

  constructor(
    private _route:ActivatedRoute,
    private _router:Router,
    private _location: Location,
    private fb:FormBuilder,
    public loader:LoaderService,
    private http: ActiveOrderService,
    private alertMessage: AlertService,

    ) {
    this.platformList = [{ label: 'Youtube', icon: 'pi pi-youtube' }];
    this.activePlatformItem = this.platformList[0];

  }
  ngOnInit(): void {
    this.confirmOrder = this.fb.group({
      checkDisclimer: [false, Validators.required],
    });
    this._route.queryParams
    .subscribe((params: any) => {
        this.isFromSync = !!params?.isFromSync;
        this.isViewSingleOrder = !!params?.isViewSingleOrder;
        this.OrderId = params?.orderId
        this.type = params?.type;
        this.extendOrder = params?.extendOrder
    
        if (this.type !== undefined) {

          this.isDisclaimerChecked=true;
          this.confirmOrder.controls['checkDisclimer'].setValue(true);
        }
            this.http.getReviewOrder(this.OrderId).pipe(
              takeUntilDestroyed(this.destroyRef),
              map(r => r.data)
            ).subscribe(r => {
              this.newOrderData = r
              if (this.newOrderData && this.newOrderData.platform && this.newOrderData.platform.length > 0) {
                this.adList = this.newOrderData.platform[0]?.addList || [];
                this.activeAdItem = this.adList.length > 0 ? this.adList[0] : null;
              }
            })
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
    this._router.navigate(['/adacity/active-orders/add-new-order'], { queryParams: { orderId: this.newOrderData.orderId } });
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
  backAddNewOrder(sourcePageType:string, buttonType:string, event:any){
    debugger
    if(this.type !=null){
      this._router.navigate(['/adacity/active-orders/home'], { queryParams: { type: this.type, sourcePage:sourcePageType } });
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
    //  const  order = JSON.parse(localStorage.getItem('Review Order') || '[]');
    //  const addNewForm = JSON.parse(localStorage.getItem('addNewForm') || '[]');
    const formData = {
         dfAgentId: 0,
         orderId: parseInt(this.OrderId),
         listingId: this.newOrderData.dfListingId,
         adCopy: this.newOrderData.platform[0].addList[0].marketingText,
         targetURL: this.newOrderData.platform[0].addList[0].targetURL,
         adBudget:  '$'+this.newOrderData.total.toString()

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
            sentryCaptureException(response)
          }
        }),
        catchError((err) => {
          this.loader.stop()
          this.alertMessage.showError(err)
          sentryCaptureException(err)
          return EMPTY;
        })
      )
      .subscribe();
  }

}
