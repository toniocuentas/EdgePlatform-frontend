import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem, MessageService } from 'primeng/api';
import { RealEstateListing, RealEstateListingResponse } from '@models/catalog';
import { EMPTY, catchError, map, take } from 'rxjs';
import { DriverService } from '@services/driver.service';
import { ActiveOrderService } from '@services/active-order.service';
import { OnboardingService } from '@services/onboarding.service';
import { LoaderService } from '@services/loader.service';
import { CatalogService } from '@services/catalog.service';
import { AlertService } from '@services/alert.service';
import { RealEstateAgentService } from '@services/real-estate-agent.service';
import { RealEstateAgentResponse } from '@models/agent';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  tabsCategories: any[] = [];
  listingEventType: boolean = false;
  activeItem: MenuItem | undefined;
  products: any[] = [];
  agents:any[]=[]
  isAddListingVisible: boolean = false;
  isAddEasyOrderVisible: boolean = false;
  orderTemplates: any;
  selectedOrderTemplate: any;
  isFromAddMoreListing: boolean = false;
  easyOrderList: any;
  realEstateListingForm!: FormGroup;
  yearBuilt: Date | undefined;
  currentYear: number = new Date().getFullYear();
  selectedYear!: number;
  selectedOrientation: string = 'horizontal';
  verticalUploadImageArray: any = [];
  horizontalUploadImageArray: any = [];
  listings!: RealEstateListing;
  searchKeyword: string = '';
  @ViewChild('fileInput') fileInput!: ElementRef;
  guideKeys: any = [
    { icon: 'pi pi-pencil', label: 'Edit Item' },
    { icon: 'pi pi-plus', label: 'Create Order' },
    { icon: 'pi pi-ellipsis-v', label: 'View more option' },
  ];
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
  driverCurrentIndex = 0;


  constructor(
    private _router: Router,
    private _route: ActivatedRoute,
    private fb: FormBuilder,
    private http: ActiveOrderService,
    private driver: DriverService,
    private cdr: ChangeDetectorRef,
    private onboardingService: OnboardingService,
    private loader: LoaderService,
    private toastmessage: MessageService,
    private httpcatalog:CatalogService,
    private alertMessage:AlertService,
    private httpActive:ActiveOrderService,
    private httpRealEstateAgent:RealEstateAgentService
  ) {}
  ngOnInit() {
    this.fetchTabs()
    this.fetch()

    this._route.queryParams.subscribe((params: any) => {
      this.isFromAddMoreListing = !!params?.isFromAddMoreListing;
    });


    this.easyOrderList = [
      {
        address: 'Test Address 1',
        city: 'Test City 1',
        price: 1,
        client: 'Test Client 1',
      },
      {
        address: 'Test Address 2',
        city: 'Test City 2',
        price: 2,
        client: 'Test Client 2',
      },
      {
        address: 'Test Address 3',
        city: 'Test City 3',
        price: 3,
        client: 'Test Client 3',
      },
      {
        address: 'Test Address 4',
        city: 'Test City 4',
        price: 4,
        client: 'Test Client 4',
      },
    ];


    
    

    this.realEstateListingForm = this.fb.group({
      DatafeedListing: [''],
      // DfListingID: ['',Validators.required],
      primaryAgent: ['',Validators.required],
      secondaryAgent:[''],
      MLSNumber: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      State: ['', Validators.required],
      Zip: ['', Validators.required],
      Bedrooms: [''],
      Bathrooms: [''],
      HalfBaths: [''],
      price: [''],
      DisplayPrice: [''],
      MarketingText: [''],
      YearBuilt: [''],
      SQFT: [''],
      // Active: [''],
      WaterFront: [''],
      Luxury: [''],
      PropertyPage: ['', Validators.required],
      Notes: [''],
      id: [''],
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.driver
        .clearMap()
        .addStep({
          element: 'h3',
          popover: {
            title: 'Catalog page',
            description:
              'This page allows you to add real estate listings, agents, and brokers.',
          },
        })
        .addStep({
          element: 'p-tabmenu ul',
          popover: {
            title: 'Choosing category',
            description: 'You can choose your category here',
          },
        })
        .addStep({
          element: 'p-tabmenu ul li a[aria-label="Real Estate Listing"]',
          popover: {
            title: 'Real Estate Listing',
            description: 'Let us add a new "Real Estate Listing"',
          },
        })
        .addStep({
          element: '#add-new-button',
          popover: {
            title: 'Add new catalog',
            description: 'Click here to add a new catalog',
            onNextClick: () => {
              const driverObj = this.driver.getDriverObj()!;
              driverObj.destroy();
            },
            onPopoverRender: () => {
              const driverObj = this.driver.getDriverObj()!;
              this.driverCurrentIndex = driverObj.getActiveIndex()! + 1;
            },
          },
        })
        .addStep({
          element: '.p-dialog-content .col-md-6',
          popover: {
            title: 'Complete info',
            description: 'Fill out all the required fields here',
          },
        })
        .addStep({
          element: '#save-btn',
          popover: {
            title: 'Save Listing',
            description:
              'After filling out all the information, click here to save the listing',
            onNextClick: () => {
              const driverObj = this.driver.getDriverObj()!;
              driverObj.destroy();
            },
            onPopoverRender: () => {
              const driverObj = this.driver.getDriverObj()!;
              this.driverCurrentIndex = driverObj.getActiveIndex()! + 1;
            },
          },
        })
        .addStep({
          element: 'table tbody tr',
          popover: {
            title: 'Congrats!',
            description: 'You have succesfully created a listing 🎉',
          },
        })
        .startDriver();
    }, 1000);
  }

  ngOnChanges(): void {}
  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;

  }

  showAddListingDialog() {
    this.isAddListingVisible = true;
  }
  showAddEasyOrderDialog() {
    this.isAddEasyOrderVisible = true;
  }

  searchTable(): void {
    if (this.searchKeyword.trim()) {
      this.products = this.products.filter((product: Record<string, any>) =>
        Object.values(product).some((value) =>
          String(value).toLowerCase().includes(this.searchKeyword.toLowerCase())
        )
      );
    } else {
      this.products = JSON.parse(
        localStorage.getItem('RealEstateListingFormData') ?? '[]'
      );
    }
  }

  onSelectRow($event: any) {
    this._router.navigate(['/adacity/catalog/review-order']);
  }

  onClickAddIcon(product:any) {
    this._router.navigate(['/adacity/active-orders/add-new-order'], { queryParams: { orderId: product.id ,createOrderType:true }  });
  }

  onClickEdit(product: any) {
    this.fetchById(product.agentID)
    // const yearBuiltDate = new Date(product.YearBuilt);
    // this.realEstateListingForm.patchValue({
    //   DatafeedListing: product.DatafeedListing,
    //   // DfListingID: product.DfListingID,
    //   agentName: product.agentName,
    //   MLSNumber: product.MLSNumber,
    //   address: product.address,
    //   city: product.city,
    //   State: product.State,
    //   Zip: product.Zip,
    //   Bedrooms: product.Bedrooms,
    //   Bathrooms: product.Bathrooms,
    //   HalfBaths: product.HalfBaths,
    //   price: product.price,
    //   DisplayPrice: product.DisplayPrice,
    //   MarketingText: product.MarketingText,
    //   YearBuilt: yearBuiltDate,
    //   SQFT: product.SQFT,
    //   // Active: product.Active,
    //   WaterFront: product.WaterFront,
    //   Luxury: product.Luxury,
    //   PropertyPage: product.PropertyPage,
    //   Notes: product.Notes,
    //   id: product.id,
    // });
    // this.horizontalUploadImageArray = product.horizontalImage;
    // this.verticalUploadImageArray = product.verticalImage;
    // this.listingEventType = false;
    // this.realEstateListingForm.markAsPristine();
    // this.realEstateListingForm.markAsUntouched();
    // this.showAddListingDialog();
  }

  handleCTAClick(eventType: any) {
    this.listingEventType = eventType;
    if(eventType){
      this.fetchAgent()
    }
    if (this.isFromAddMoreListing) {
      this.isAddEasyOrderVisible = true;
    } else {
      this.showAddListingDialog();
      this.cdr.detectChanges();
      this.driver.startDriver(this.driverCurrentIndex);
    }
  }

  gotoReviewOrder() {
    this._router.navigate(['/adacity/catalog/review-order'], {
      queryParams: { isFromAddMore: true },
    });
  }
  onSubmitRealEstateForm(type: any) {
   const primaryAgent = this.realEstateListingForm.controls['primaryAgent'].value
   const secondaryAgent = this.realEstateListingForm.controls['primaryAgent'].value
    const formData = new FormData();
    formData.append('DatafeedListing', this.realEstateListingForm.controls['DatafeedListing'].value  == true ? '1' :'0');
    formData.append('DfListingID', primaryAgent.agentID);
    formData.append('AgentID', primaryAgent.agentID);
    formData.append('EntityID', this.activeItem?.id ?? '');
    formData.append('MLSNumber', this.realEstateListingForm.controls['MLSNumber'].value);
    formData.append('Address', this.realEstateListingForm.controls['address'].value);
    formData.append('City', this.realEstateListingForm.controls['city'].value);
    formData.append('State', this.realEstateListingForm.controls['State'].value);
    formData.append('Zip', this.realEstateListingForm.controls['Zip'].value);
    formData.append('Bedrooms', this.realEstateListingForm.controls['Bedrooms'].value);
    formData.append('Bathrooms', this.realEstateListingForm.controls['Bathrooms'].value);
    formData.append('HalfBaths', this.realEstateListingForm.controls['HalfBaths'].value);
    formData.append('Price', this.realEstateListingForm.controls['price'].value);
    formData.append('DisplayPrice', this.realEstateListingForm.controls['DisplayPrice'].value == true ? '1' :'0');
    formData.append('MarketingText', this.realEstateListingForm.controls['MarketingText'].value);
    formData.append('YearBuilt', this.realEstateListingForm.controls['YearBuilt'].value);
    formData.append('SQFT', this.realEstateListingForm.controls['SQFT'].value);
    formData.append('Active', '1'); 
    formData.append('WaterFront', this.realEstateListingForm.controls['WaterFront'].value == true ? '1' :'0');
    formData.append('Luxury', this.realEstateListingForm.controls['Luxury'].value == true ? '1' :'0');
    formData.append('PropertyPage', this.realEstateListingForm.controls['PropertyPage'].value);
    formData.append('Notes', this.realEstateListingForm.controls['Notes'].value);
    formData.append('SecondaryAgentID', secondaryAgent.agentID);
    formData.append('LastUpdatedBy', '1');
    formData.append('CreatedBy', '1');
    this.horizontalUploadImageArray.forEach((media: { image: string | Blob; }, index: any) => {
      if (media.image) {
        formData.append(`MediaHorizontal[${index}]`, media.image);
      } else {
        console.error('Horizontal image is undefined');
      }
    });
    
    this.verticalUploadImageArray.forEach((media: { image: string | Blob; }, index: any) => {
      if (media.image) {
        formData.append(`MediaVertical[${index}]`, media.image);
      } else {
        console.error('Vertical image is undefined');
      }
    });
    
    
      this.loader.start()
      this.httpcatalog
        .create(formData)
        .pipe(
          map((response:any) => {
            this.loader.stop()
            console.log(response)
            if(response.isSuccess){
              this.loader.stop()
              this.isAddListingVisible = false
              this.alertMessage.showSuccess(response.message)
              this.fetch()
             }else{
              this.alertMessage.showErrorMsg(response.message)
             }
          }),
          catchError((err) => {
            this.loader.stop()
               this.alertMessage.showError(err)
            return EMPTY;
          })
        )
        .subscribe();
  
    // this.updateForm()
   
  }


  createOrder(type: any){
    this.listings = this.realEstateListingForm.value;
    const object = {
      ...this.listings,
      horizontalImage: this.horizontalUploadImageArray,
      verticalImage: this.verticalUploadImageArray,
      catelogCategory:this.activeItem
    };

    if (type === true) {
      const uniqueId = Date.now().toString();
      this.realEstateListingForm.get('id')?.setValue(uniqueId);
      object['id'] = uniqueId;
      this.products.push(object);
    } else {
      const idToUpdate = this.realEstateListingForm.get('id')?.value;
      const index = this.products.findIndex(
        (product: any) => product.id === idToUpdate
      );
      if (index !== -1) {
        this.products[index] = { ...this.products[index], ...object };
      }
    }
    localStorage.setItem(
      'RealEstateListingFormData',
      JSON.stringify(this.products)
    );

    this._router.navigate(['/adacity/active-orders/add-new-order'], { queryParams: { orderId: this.realEstateListingForm.get('id')?.value ,createOrderType:true }  });
 
  }


   updateForm(){
    this.realEstateListingForm.reset();
    this.realEstateListingForm.markAsPristine();
    this.realEstateListingForm.markAsUntouched();
    this.verticalUploadImageArray = [];
    this.horizontalUploadImageArray = [];
    this.isAddListingVisible = false;
    this.cdr.detectChanges();
    this.driver.startDriver(this.driverCurrentIndex);
    this.isAddListingVisible = false;
    this.onboardingService.completeCatalogItem();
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
    console.log(file)
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      const url = event.target.result;
      if (this.selectedOrientation == 'horizontal') {
        this.horizontalUploadImageArray.push({
          image: url,
          selectedOrientation: 'horizontal',
          flag: this.horizontalUploadImageArray.length <= 5 ? true : false,
        });
      } else {
        this.verticalUploadImageArray.push({
          image: url,
          selectedOrientation: 'vertical',
          flag: this.verticalUploadImageArray.length <= 5 ? true : false,
        });
      }
    };
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  onSubmit() {}



  syncData() {
    this.products = [];
    this.fetch()
  }


  fetchAgent(){
    this.loader.start()
    this.httpRealEstateAgent
      .getAllAgent()
      .pipe(
        map((response:RealEstateAgentResponse ) => {
          this.loader.stop()
          if(response.isSuccess){
            this.agents= response.data
           }else{
            this.alertMessage.showErrorMsg(response.message)
           }
        }),
        catchError((err) => {
          this.loader.stop()
             this.alertMessage.showError(err)
          return EMPTY;
        })
      )
      .subscribe();
  }


  fetchById(agentID:any){
    this.loader.start()
    this.httpcatalog
      .getListingById(agentID)
      .pipe(
        map((response:RealEstateListingResponse) => {
          this.loader.stop()
          if(response.isSuccess){
            this.loader.stop()
            console.log(response.data)
           }else{
            this.alertMessage.showErrorMsg(response.message)
           }
        }),
        catchError((err) => {
          this.loader.stop()
             this.alertMessage.showError(err)
          return EMPTY;
        })
      )
      .subscribe();
  }

  fetch(){
    this.loader.start()
    this.httpcatalog
      .getAllListing()
      .pipe(
        map((response:RealEstateListingResponse ) => {
          this.loader.stop()
          if(response.isSuccess){
           this.products = response.data
           }else{
            this.alertMessage.showErrorMsg(response.message)
           }
        }),
        catchError((err) => {
          this.loader.stop()
             this.alertMessage.showError(err)
          return EMPTY;
        })
      )
      .subscribe();
  }

  fetchTabs() {
    this.loader.start();
    this.httpActive
      .getCategoryList()
      .pipe(
        map((response: any) => {
          this.loader.stop();
         if(response.isSuccess){
          this.tabsCategories = response.data.map((item: any,index: number) => ({
            id: item.entityID,
            label: item.entityName,
            disabled: index === 1
          }));
          this.activeItem =  this.tabsCategories[0];
         }else{
          this.alertMessage.showErrorMsg(response.message)
         }
        
        }),
        catchError((err) => {
          this.loader.stop();
          this.alertMessage.showError(err);
          return EMPTY;
        })
      )
      .subscribe();
  }
  
}
