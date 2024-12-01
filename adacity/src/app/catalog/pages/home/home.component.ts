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
import { RealEstateListing } from '@models/catalog';
import { EMPTY, catchError, map, take } from 'rxjs';
import { DriverService } from '@services/driver.service';
import { ActiveOrderService } from '@services/active-order.service';
import { OnboardingService } from '@services/onboarding.service';
import { LoaderService } from '@services/loader.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  tabsCategories: any[] = [];
  listingEventType: boolean = false;
  activeItem: MenuItem | undefined;
  products: any = [];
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
    { field: 'agentId', header: 'Agent Name' },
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

  agents = [{agentId:1563, name:"Bill Wayne"}, {agentId:5486, name:"Mary Stinson"}]

  constructor(
    private _router: Router,
    private _route: ActivatedRoute,
    private fb: FormBuilder,
    private http: ActiveOrderService,
    private driver: DriverService,
    private cdr: ChangeDetectorRef,
    private onboardingService: OnboardingService,
    private loader: LoaderService,
    private toastmessage: MessageService
  ) {}
  ngOnInit() {
    this.fetchCategory();
    this.products = JSON.parse(
      localStorage.getItem('RealEstateListingFormData') ?? '[]'
    );
    this._route.queryParams.subscribe((params: any) => {
      this.isFromAddMoreListing = !!params?.isFromAddMoreListing;
    });

    this.orderTemplates = [
      { name: 'Real Estate Listing - Youtube only', code: 'T1' },
      // { name: 'Template 2', code: 'T2' }
    ];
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
    console.log(this.realEstateListingForm.get('agentName'))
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
    const yearBuiltDate = new Date(product.YearBuilt);
    this.realEstateListingForm.patchValue({
      DatafeedListing: product.DatafeedListing,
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
      YearBuilt: yearBuiltDate,
      SQFT: product.SQFT,
      // Active: product.Active,
      WaterFront: product.WaterFront,
      Luxury: product.Luxury,
      PropertyPage: product.PropertyPage,
      Notes: product.Notes,
      id: product.id,
    });
    this.horizontalUploadImageArray = product.horizontalImage;
    this.verticalUploadImageArray = product.verticalImage;
    this.listingEventType = false;
    this.realEstateListingForm.markAsPristine();
    this.realEstateListingForm.markAsUntouched();
    this.showAddListingDialog();
  }

  handleCTAClick(eventType: any) {
    this.listingEventType = eventType;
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
    this.listings = this.realEstateListingForm.value;
    const object = {
      ...this.listings,
      horizontalImage: this.horizontalUploadImageArray,
      verticalImage: this.verticalUploadImageArray,
     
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

    this.updateForm()
   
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

  fetchCategory() {
    this.http
      .getCategoryList()
      .pipe(
        take(1),
        map((response: any) => {
          this.tabsCategories = response;
          this.activeItem = response[0];
        }),
        catchError((err) => {
          const error = err.error?.message || 'An unknown error occurred';
          console.log('Error', error);
          return EMPTY;
        })
      )
      .subscribe();
  }

  syncData() {
    this.loader.start();
    this.products = [];
    setTimeout(() => {
      this.loader.stop();
      this.products = JSON.parse(
        localStorage.getItem('RealEstateListingFormData') ?? '[]'
      );
      this.toastmessage.add({
        severity: 'success',
        summary: 'Success!',
        detail: 'Data fetched successfully'
      });
    }, 3000);
  }
}
