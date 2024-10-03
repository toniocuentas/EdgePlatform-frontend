import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-review-order',
  templateUrl: './review-order.component.html',
  styleUrl: './review-order.component.scss'
})
export class ReviewOrderComponent {
  adList: any = [];
  activeAdItem: any;
  isPaymentModalVisible:boolean = false;
  selectedPayMethod:any;
  isFromAddMore:boolean = false;
  payMethodsList = [
    { name: 'Visa', code: 'Cat1' },
    { name: 'Mastercard', code: 'Cat2' },
    { name: 'Paypal ', code: 'Cat3' }
  ];
  constructor(private _route:ActivatedRoute,private _location: Location) {
    this.adList = [{ label: '1408, Main Street Scott City, MO, 1700292289', icon: '' }];//, { label: 'Ad-2', icon: '' }, { label: 'Ad-3', icon: '' }
    this.activeAdItem = this.adList[0];
    this.selectedPayMethod = this.payMethodsList[0];
    this._route.queryParams
    .subscribe((params: any) => {
      this.isFromAddMore = !!params?.isFromAddMore;
    });
  }

  showPaymentMethodModal(){
    this.isPaymentModalVisible = true;
  }
  navigateBack(){
    this._location.back()


  }
}
