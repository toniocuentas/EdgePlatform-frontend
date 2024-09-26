import { Component } from '@angular/core';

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
  payMethodsList = [
    { name: 'Visa', code: 'Cat1' },
    { name: 'Mastercard', code: 'Cat2' },
    { name: 'Paypal ', code: 'Cat3' }
  ];
  constructor() {
    this.adList = [{ label: 'Ad-1', icon: '' }, { label: 'Ad-2', icon: '' }, { label: 'Ad-3', icon: '' }];
    this.activeAdItem = this.adList[0];
    this.selectedPayMethod = this.payMethodsList[0];
  }

  showPaymentMethodModal(){
    this.isPaymentModalVisible = true;
  }
}
