import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
  selector: 'app-review-order',
  templateUrl: './review-order.component.html',
  styleUrl: './review-order.component.scss'
})
export class ReviewOrderComponent implements OnInit{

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
  payMethodsList = [
    { name: 'Visa', code: 'Cat1' },
    { name: 'Mastercard', code: 'Cat2' },
    { name: 'Paypal ', code: 'Cat3' }
  ];
  constructor(private _route:ActivatedRoute ,private _router:Router ,private _location: Location) {
    this.adList = [{ label: '1408, Main Street Scott City, MO, 1700292289', icon: '' }];
    this.activeAdItem = this.adList[0];
    this.selectedPayMethod = this.payMethodsList[0];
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
  }

  showPaymentMethodModal(){
    this.isPaymentModalVisible = true;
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
}
