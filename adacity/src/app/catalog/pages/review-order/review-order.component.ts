import { Component } from '@angular/core';

@Component({
  selector: 'app-review-order',
  templateUrl: './review-order.component.html',
  styleUrl: './review-order.component.scss'
})
export class ReviewOrderComponent {
  adList: any = [];
  activeAdItem: any;
  constructor() {
    this.adList = [{ label: 'Ad-1', icon: '' }, { label: 'Ad-2', icon: '' }, { label: 'Ad-3', icon: '' }];
    this.activeAdItem = this.adList[0];
  }
}
