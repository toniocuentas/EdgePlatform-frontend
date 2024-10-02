import { ChangeDetectorRef, Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-new-order',
  templateUrl: './add-new-order.component.html',
  styleUrl: './add-new-order.component.scss'
})
export class AddNewOrderComponent implements OnInit,OnChanges {
  platformsList: Array<string> | undefined;
  selectedTemplate:any = ''
  categoriesList: any;
  itemsList: any;
  adList: any = [];
  adTemplateList: any = [];
  activeAdItem: any;
  imagesTabList: any = [];
  activeImageTabList: any;
  platformList: any = [];
  platformArray: any ;
  activePlatformItem: any;
  isSelectAdMenu:boolean = false;
  isImageEdit:boolean = false;
  isEditListingFormVisible:boolean = false;
  stepActive:number = 0;
  selectedOrientation: string = '';
  editItemLabel: string = 'Edit Item';
  steps:any = [
    { image: 'assets/house.png' },
    { image: 'assets/house.png' },
    { image: 'assets/house.png' },
    { image: 'assets/house.png' },
    { image: 'assets/house.png' },
    { image: 'assets/house.png' },
  ]
  @ViewChild('fileInput') fileInput!: ElementRef;
  platform:any =[]
  constructor(private cdr: ChangeDetectorRef, private _router:Router) {
    this.adList = [];//, { label: 'Ad-2', icon: '' }, { label: 'Ad-3', icon: '' }
    this.adTemplateList = [{ label: 'Ad-Template-1', icon: '' },{ label: 'Ad-Template-2', icon: '' }];//, { label: 'Ad-Template-2', icon: '' }, { label: 'Ad-Template-3', icon: '' }
    this.activeAdItem = this.adList[0];
    this.platformList = [];
    this.activePlatformItem = this.platformList[0];
    this.imagesTabList = [
      { label: 'Too long shorten.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Describe more features.', icon: 'pi pi-check-circle' },
      { label: 'Add number of baths/bedrooms.', icon: 'pi pi-times-circle' }
    ];
    this.platform = [
      { name: 'Youtube' },
      { name: 'Instagram' },
      { name: 'Twitter' },
      { name: 'Facebook' },
      { name: 'LinkedIn' },
      { name: 'TikTok' },
      { name: 'Snapchat' },
      { name: 'Pinterest' },
      { name: 'Reddit' },
      { name: 'Twitch' },
      { name: 'WhatsApp' },
      { name: 'Telegram' },
      { name: 'Discord' },
      { name: 'Vimeo' },
      { name: 'WeChat' },
      { name: 'Tumblr' },
      { name: 'Flickr' },
      { name: 'Quora' },
      { name: 'MySpace' },
      { name: 'Meetup' }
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

  showCreateAddsDialog(){
    this.isSelectAdMenu = true
  }

  addMoreAd() {
    const newAdNumber = this.adList.length + 1;
    this.adList = [...this.adList, { label: `Ad-${newAdNumber}`, icon: '' }];
    this.activeAdItem = this.adList[0]; 
    this.isSelectAdMenu = false;
    this.cdr.detectChanges();
}
  gotoReviewOrder(){
    this._router.navigate(['/adacity/active-orders/review-order']);
  }

onChipsAdd(event: any) {
  if(event.originalEvent == undefined  || event.originalEvent.selected ==  false){
    const platformName = event.itemValue.name;
    const index = this.platformList.findIndex((chip: { label: any; }) => chip.label === platformName);
    if (index >= 0) {
        this.platformList.splice(index, 1);
        this.cdr.detectChanges(); 
    }
  }
 else{
  const platformName = event?.itemValue?.name
  if (platformName) {
      const exists = this.platformList.some((chip: { label: string }) => chip.label === platformName);
      if (!exists) {
          this.platformList.push({ label: platformName, icon: '' });
          this.cdr.detectChanges(); 
      }
  }
   }
   
}


  showEditListingForm(){
    this.isEditListingFormVisible = true;
    this.editItemLabel = 'Cancel';
  }

  toggleCheck(event: Event): void {
    const parentElement = (event.target as HTMLElement).closest('.stepper-grid-images');
    if (parentElement) {
      const checkElement = parentElement.querySelector('.check');
      if (checkElement) {

        checkElement.classList.toggle('hidden');
      }
    }
  }


  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.uploadImage(file);
    }
  }

  uploadImage(file: File): void {
    const reader = new FileReader();
    reader.readAsDataURL(file); 
    reader.onload = (event: any) => { 
      const url = event.target.result; 
      this.steps.push({ image: url }); 
    };
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

}
