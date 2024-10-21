import { ChangeDetectorRef, Component, ElementRef, EventEmitter, OnChanges, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-add-new-order',
  templateUrl: './add-new-order.component.html',
  styleUrl: './add-new-order.component.scss',
  providers: [MessageService]
})
export class AddNewOrderComponent implements OnInit, OnChanges {
  listingForm!: FormGroup;
  addNewForm!:FormGroup
  addTemplateForm!:FormGroup
  isLoading:boolean = false
  platformsList: Array<string> | undefined;
  selectedTemplate: any = ''
  categoriesList: any;
  itemsList: any;
  adList: any = [];
  adTemplateList: any = [];
  activeAdItem: any;
  selectdAddItem: any = [];
  imagesTabList: any = [];
  activeImageTabList: any;
  platformList: any = [];
  platformArray: any;
  activePlatformItem: any;
  isSelectAdMenu: boolean = false;
  isImageEdit: boolean = false;
  isEditListingFormVisible: boolean = false;
  stepActive: number = 0;
  selectedOrientation: string = 'horizontal';
  editItemLabel: string = 'Edit Item';
  catalogProduct:any
  steps: any = [
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },

  ]
  @ViewChild('fileInput') fileInput!: ElementRef;
  platform: any = []
  constructor(private cdr: ChangeDetectorRef, private _router: Router, private messageService: MessageService,private fb: FormBuilder) {
    this.adList = [];//, { label: 'Ad-2', icon: '' }, { label: 'Ad-3', icon: '' }
    this.adTemplateList = [{ name: 'Ad-Template-1', icon: '' }, { name: 'Ad-Template-2', icon: '' }];//, { label: 'Ad-Template-2', icon: '' }, { label: 'Ad-Template-3', icon: '' }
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
    this.catalogProduct = JSON.parse(localStorage.getItem('RealEstateListingFormData') ?? '[]');
    this.categoriesList  = [
      { label: 'Real Estate Listing', icon: '' },
      { label: 'Real Estate Agent', icon: '' },
      { label: 'Real State Team', icon: '' },
      { label: 'Broker', icon: '' },
      { label: 'Office', icon: '' }
    ];
    this.itemsList = [
      { name: 'Item 1', code: 'Item1' },
      { name: 'Item 2', code: 'Item2' },
      { name: 'Item 3', code: 'Item3' }
    ];
    
    this.addNewForm = this.fb.group({
      adName: ['', Validators.required],
      price: ['', Validators.required],
      dateRange: [null], 
      targetUrl: ['', Validators.required],
      marketingText: ['', Validators.required],
      orientation:[''],
      category:['',Validators.required],
      itemCatalog:['',Validators.required],
      platforms:['',Validators.required]

    });

    this.listingForm = this.fb.group({
      DatafeedListing: [''],
      // DfListingID: ['',Validators.required],
      agentName: ['Agent Name'],
      MLSNumber: ['',Validators.required],
      address: ['',Validators.required],
      city: ['',Validators.required],
      State: ['',Validators.required],
      Zip: ['',Validators.required],
      Bedrooms: ['',Validators.required],
      Bathrooms: ['',Validators.required],
      HalfBaths: ['',Validators.required],
      price: ['',Validators.required],
      DisplayPrice: [''],
      MarketingText: ['',Validators.required],
      YearBuilt: ['',Validators.required],
      SQFT: ['',Validators.required],
      // Active: [''],
      WaterFront: [''],
      Luxury: [''],
      PropertyPage: ['',Validators.required],
      Notes: ['',Validators.required],
      id: [''],
    });

    this.addTemplateForm = this.fb.group({
      addTemplate: ['', Validators.required],
      checkDisclimer: [false, Validators.requiredTrue], 
    });

  }
  ngOnChanges() {
    // console.log(this.platformList);
  }
  showAdTemplateDialog() {
    this.isSelectAdMenu = true;
  }
  showEditImageDialog() {
    this.isImageEdit = true;
  }

  showCreateAddsDialog() {
    this.isSelectAdMenu = true
  }

  addMoreAd() {
    const newAdNumber = this.adList.length + 1;
    this.adList = [...this.adList, { label: `Ad-${newAdNumber}`, icon: '' }];
    this.activeAdItem = this.adList[0];
    this.steps.forEach((steps: { image: any; }) => {
      this.selectdAddItem.push({ image: steps.image, selectedStatus: true });
    });
    this.isSelectAdMenu = false;
    this.cdr.detectChanges();
  }
  gotoReviewOrder() {
    this._router.navigate(['/adacity/active-orders/review-order']);
  }

  onChipsAdd(event: any) {
    if (event.originalEvent == undefined || event.originalEvent.selected == false) {
      const platformName = event.itemValue.name;
      const index = this.platformList.findIndex((chip: { label: any; }) => chip.label === platformName);
      if (index >= 0) {
        this.platformList.splice(index, 1);
        this.cdr.detectChanges();
      }
    }
    else {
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
  onChipsAllAdd($event: any) {
    if ($event.checked === true) {
      this.platformList = [];
      this.platform.forEach((platform: { name: any; }) => {
        this.platformList.push({ label: platform.name, icon: '' });
      });
    } else {
      this.platformList = [];
    }
  }


  showEditListingForm() {
    this.isEditListingFormVisible = true;
    this.editItemLabel = 'Cancel';
  }

  toggleCheck(index: number): void {
    const item = this.selectdAddItem[index];

    if (item) {
      const selectedCount = this.selectdAddItem.filter((i: { selectedStatus: any; }) => i.selectedStatus).length;
      if (!item.selectedStatus && selectedCount >= 6) {
        this.messageService.add({ severity: 'warn', summary: 'Warning', detail: 'You can only select up to 6 images.' });
        return;
      }

      item.selectedStatus = !item.selectedStatus;

    }
  }

  showWarning(): void {
    this.messageService.add({ severity: 'warn', summary: 'Warning', detail: 'Please select at least 6 image.' });

  }
  getSelectedCount(): number {
    if(this.selectdAddItem.filter((i: { selectedStatus: any; }) => i.selectedStatus).length == 6){
      this.isLoading = true
      setTimeout(() => {
        this.isLoading = false;
    }, 15000);
    }
    return this.selectdAddItem.filter((i: { selectedStatus: any; }) => i.selectedStatus).length;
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
      this.selectdAddItem.push({ image: url, selectedStatus: false });
    };
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }


  onSubmit() {
    if (this.listingForm.valid) {
    } else {
      this.listingForm.markAllAsTouched();
    }
  }
  onItemSelect($event:any){
   const product = $event.value
   this.listingForm.patchValue({
    // DatafeedListing: product.DatafeedListing,
    // DfListingID: product.DfListingID,
    agentName: product.agentName,
    MLSNumber: product.MLSNumber,
    address: product.address,
    city: product.city,
    State: product.State,
    Zip: product.Zip,
    Bedrooms: product.Bedrooms,
    Bathrooms: product.Bathrooms,
    HalfBaths: product.HalfBaths,
    price: product.price,
    DisplayPrice: product.DisplayPrice,
    MarketingText: product.MarketingText,
    YearBuilt: product.YearBuilt,
    SQFT: product.SQFT,
    // Active: product.Active,
    WaterFront: product.WaterFront,
    Luxury: product.Luxury,
    PropertyPage: product.PropertyPage,
    Notes: product.Notes,
    id:product.id
});
  }
}
