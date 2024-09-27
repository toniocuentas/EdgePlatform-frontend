import { ChangeDetectorRef, Component, OnChanges, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-new-order',
  templateUrl: './add-new-order.component.html',
  styleUrl: './add-new-order.component.scss'
})
export class AddNewOrderComponent implements OnInit,OnChanges {
  platformsList: Array<string> | undefined;
  categoriesList: any;
  itemsList: any;
  adList: any = [];
  adTemplateList: any = [];
  activeAdItem: any;
  imagesTabList: any = [];
  activeImageTabList: any;
  platformList: any = [];
  platformArray: any = ['Youtube'];
  activePlatformItem: any;
  isSelectAdMenu:boolean = false;
  isImageEdit:boolean = false;
  stepActive:number = 0;
  constructor(private cdr: ChangeDetectorRef, private _router:Router) {
    this.adList = [{ label: 'Ad-1', icon: '' }];//, { label: 'Ad-2', icon: '' }, { label: 'Ad-3', icon: '' }
    this.adTemplateList = [{ label: 'Ad-Template-1', icon: '' }];//, { label: 'Ad-Template-2', icon: '' }, { label: 'Ad-Template-3', icon: '' }
    this.activeAdItem = this.adList[0];
    this.platformList = [{ label: 'Youtube', icon: 'pi pi youtube' }];
    this.activePlatformItem = this.platformList[0];
    this.imagesTabList = [
      { label: 'Too long shorten.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Describe more features.', icon: 'pi pi-check-circle' },
      { label: 'Add number of baths/bedrooms.', icon: 'pi pi-times-circle' }
    ];
    this.activeImageTabList = this.imagesTabList[0];
  }
  ngOnInit(): void {
    this.categoriesList = [
      { name: 'Cat 1', code: 'Cat1' },
      { name: 'Cat 2', code: 'Cat2' },
      { name: 'Cat 3', code: 'Cat3' }
    ];
    this.itemsList = [
      { name: 'Item 1', code: 'Item1' },
      { name: 'Item 2', code: 'Item2' },
      { name: 'Item 3', code: 'Item3' }
    ];
  }
  ngOnChanges(){
    // console.log(this.platformList);
  }
  showAdTemplateDialog(){
    this.isSelectAdMenu = true;
  }
  showEditImageDialog(){
    this.isImageEdit = true;
  }
  onChipsAdd($event:any){
    this.platformList.push({ label: $event?.value, icon: '' });
    this.cdr.detectChanges();
    console.log(this.platformList);
    console.log(this.platformArray);
  }

  gotoReviewOrder(){
    this._router.navigate(['/adacity/active-orders/review-order']);
  }
}
