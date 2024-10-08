import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  items: MenuItem[] | undefined;
  listingEventType:boolean = false
  activeItem: MenuItem | undefined;
  products: any;
  isAddListingVisible: boolean = false;
  isAddEasyOrderVisible: boolean = false;
  orderTemplates: any;
  selectedOrderTemplate: any;
  isFromAddMoreListing:boolean = false;
  easyOrderList: any;
  realEstateListingForm ! : FormGroup ;
  yearBuilt: Date | undefined;
  currentYear: number = new Date().getFullYear();
  selectedYear!: number;
  selectedOrientation: string = 'horizontal';
  verticalUploadImageArray:any = []
  horizontalUploadImageArray:any = []
  @ViewChild('fileInput') fileInput!: ElementRef;
  guideKeys: any = [{ icon: 'pi pi-pencil', label: 'Edit Item' }, { icon: 'pi pi-plus', label: 'Create Order' }];
  tableColumns = [
    { field: 'agentName', header: 'Agent Name' },
    { field: 'address', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
  ];
  easyOrderColumns = [
    { field: 'agentName', header: 'Agent Name' },
    { field: 'address', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
  ];
  constructor(private _router: Router, private _route:ActivatedRoute, private fb :FormBuilder) { }
  ngOnInit() {
    console.log(this.horizontalUploadImageArray)
    this._route.queryParams
    .subscribe((params: any) => {
      this.isFromAddMoreListing = !!params?.isFromAddMoreListing;
    });
    this.items = [
      { label: 'Real Estate Listing', icon: '' },
      { label: 'Real Estate Agent', icon: '' },
      { label: 'Real State Team', icon: '' },
      { label: 'Broker', icon: '' },
      { label: 'Office', icon: '' }
    ];
    this.activeItem = this.items[0];
    this.products = [
      {
        agentName: 'Jennifer Moehsmer',
        address: '207 Poplar Street',
        city: 'Marble Hill',
        price: 134900,
      },
      {
        agentName: 'Jacob Fish',
        address: '306 Julies Drive',
        city: 'Jackson',
        price: 200000,
      },
      {
        agentName: 'Chris Cole',
        address: '1224 W Cape Rock Dr',
        city: 'Cape Girardeau',
        price: 70000,
      },
      {
        agentName: 'Kathi Fish',
        address: 'Lot 2 Deer Crest',
        city: 'Marble Hill',
        price: 360000,
      },
      {
        agentName: 'Debra Martin',
        address: '953 E Rodney Drive',
        city: 'Cape Girardeau',
        price: 170000,
      }
    ];
    
    this.orderTemplates = [
      { name: 'Real Estate Listing - Youtube only', code: 'T1' },
      // { name: 'Template 2', code: 'T2' }
    ];
    this.easyOrderList = [
      { address: 'Test Address 1', city: 'Test City 1', price: 1, client: 'Test Client 1' },
      { address: 'Test Address 2', city: 'Test City 2', price: 2, client: 'Test Client 2' },
      { address: 'Test Address 3', city: 'Test City 3', price: 3, client: 'Test Client 3' },
      { address: 'Test Address 4', city: 'Test City 4', price: 4, client: 'Test Client 4' }
    ];


    this.realEstateListingForm = this.fb.group({

      DatafeedListing: [''],
      DfListingID: ['',Validators.required],
      AgentID: ['',Validators.required],
      MLSNumber: ['',Validators.required],
      Address: ['',Validators.required],
      City: ['',Validators.required],
      State: ['',Validators.required],
      Zip: ['',Validators.required],
      Bedrooms: ['',Validators.required],
      Bathrooms: ['',Validators.required],
      HalfBaths: ['',Validators.required],
      Price: ['',Validators.required],
      DisplayPrice: [''],
      MarketingText: ['',Validators.required],
      YearBuilt: ['',Validators.required],
      SQFT: ['',Validators.required],
      Active: [''],
      WaterFront: [''],
      Luxury: [''],
      PropertyPage: ['',Validators.required],
      Notes: ['',Validators.required],

    });

  }

  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;
  }

  showAddListingDialog() {
    this.isAddListingVisible = true;
  }
  showAddEasyOrderDialog() {
    this.isAddEasyOrderVisible = true;
  }

  onSelectRow($event: any) {
    this._router.navigate(['/adacity/catalog/review-order']);
  }

  onClickAddIcon() {
    this._router.navigate(['/adacity/active-orders/home'], { queryParams: { isFromAddIcon: true } });
  }
  onClickEdit(eventType:any) {
    this.listingEventType = eventType
    this.showAddListingDialog();
  }
  handleCTAClick(eventType:any){
    this.listingEventType = eventType
    if(this.isFromAddMoreListing){
      this.isAddEasyOrderVisible = true;
    
    }
    else{
      this.showAddListingDialog();
    }
  }

  gotoReviewOrder(){
    this._router.navigate(['/adacity/catalog/review-order'],{queryParams:{isFromAddMore:true}})
  }

  onSubmitRealEstateForm(){
   
      let realEstateListingFormData = {
        horizontalImage:this.horizontalUploadImageArray,
        verticalImage:this.verticalUploadImageArray,
        formdata:this.realEstateListingForm.value
      }
      this.isAddListingVisible = false
      localStorage.setItem('RealEstateListingFormData', JSON.stringify(realEstateListingFormData))
    
  
    
    
  }

  onDateSelect(event: Date): void {
    if (event) {
      this.selectedYear = event.getFullYear();
    }
}

onFileSelected(event: any): void {
  const files: FileList = event.target.files;
  if (files.length > 0) {
    for (let i = 0; i < files.length; i++) {
      this.uploadImage(files[i]);
    }
    event.target.value = '';
  }
}

uploadImage(file: File): void {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = (event: any) => {
    const url = event.target.result;
    if(this.selectedOrientation == 'horizontal'){
      this.horizontalUploadImageArray.push ({ image: url, selectedOrientation: 'horizontal' });
    }else{
      this.verticalUploadImageArray.push ({ image: url, selectedOrientation: 'vertical' });
    }
  };
}

triggerFileInput(): void {
  this.fileInput.nativeElement.click();
}

onSubmit(){

}

}
