import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ActiveOrderService } from 'app/services/active-order.service';
import { MessageService } from 'primeng/api';
import { EMPTY, catchError, map, take } from 'rxjs';
import { TabViewChangeEvent } from 'primeng/tabview';
import { MultiSelect } from 'primeng/multiselect';
import { formatDateRange, getFormattedDateTime } from '@utils/date-utils';
import { LoaderService } from '@services/loader.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RealEstateListingResponse } from '@models/catalog';
import { CatalogService } from '@services/catalog.service';
import { AlertService } from '@services/alert.service';

@Component({
  selector: 'app-add-new-order',
  templateUrl: './add-new-order.component.html',
  styleUrl: './add-new-order.component.scss',
  providers: [MessageService],
})
export class AddNewOrderComponent implements OnInit {
  @ViewChild('multiSelect') multiSelect!: MultiSelect;
  listingForm!: FormGroup;
  addNewForm!: FormGroup;
  addTemplateForm!: FormGroup;
  newOrderplatforms: any[] = [];
  isLoading: boolean = false;
  isLoadingVideo: boolean = false;
  platforms: any[] = [];
  selectedPlatFormIndex: any = null;
  listAdsHorizontalImage: any[] = [];
  ListAdsverticalImage: any[] = [];
  platformsList: Array<string> | undefined;
  selectedTemplate: any = '';
  categoriesList: any;
  itemsList: any;
  adList: any = [];
  adTemplateList: any = [];
  activeAdItem: any;
  selectdAddItem: any = [];
  selectdAddItemData: any = [];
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
  catalogProduct: any;
  newOrder: any[] = [];
  selectedCategory: any = [];
  editOrder: any;
  steps: any = [
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
  ];
  @ViewChild('fileInput') fileInput!: ElementRef;
  platform: any = [];

  private destroyRef = inject(DestroyRef);

  constructor(
    private cdr: ChangeDetectorRef,
    private _router: Router,
    private messageService: MessageService,
    private fb: FormBuilder,
    private http: ActiveOrderService,
    private loader: LoaderService,
    private route: ActivatedRoute,
    private httpcatalog:CatalogService,
    private alertMessage:AlertService
  ) {
    this.imagesTabList = [
      { label: 'Too long shorten.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Describe more features.', icon: 'pi pi-check-circle' },
      { label: 'Add number of baths/bedrooms.', icon: 'pi pi-times-circle' },
    ];

    this.activeImageTabList = this.imagesTabList[0];
  }
  ngOnInit(): void {
    this.fetchCategory();
    this.addNewForm = this.fb.group({
      adName: ['', Validators.required],
      price: ['', Validators.required],
      dateRange: [null, Validators.required],
      targetUrl: ['', Validators.required],
      marketingText: ['', Validators.required],
      orientation: [''],
      category: ['', Validators.required],
      itemCatalog: ['', Validators.required],
      platforms: ['', Validators.required],
    });

    this.addNewForm.controls['platforms'].disable();

    this.listingForm = this.fb.group({
      DatafeedListing: [''],
      // DfListingID: ['',Validators.required],
      agentName: ['Agent Name'],
      MLSNumber: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      State: ['', Validators.required],
      Zip: ['', Validators.required],
      Bedrooms: ['', Validators.required],
      Bathrooms: ['', Validators.required],
      HalfBaths: ['', Validators.required],
      price: ['', Validators.required],
      DisplayPrice: [''],
      MarketingText: ['', Validators.required],
      YearBuilt: [null, Validators.required],
      SQFT: ['', Validators.required],
      // Active: [''],
      WaterFront: [''],
      Luxury: [''],
      PropertyPage: ['', Validators.required],
      Notes: ['', Validators.required],
      id: [''],
    });
    this.addTemplateForm = this.fb.group({
      addTemplate: ['', Validators.required],
      checkDisclimer: [false, Validators.requiredTrue],
    });


    this.route.queryParams.subscribe((params: any) => {
      const createOrderType = params?.createOrderType
      if(createOrderType !=  'true'){
        this.editOrder = params?.orderId;
        if (this.editOrder) {
          const reviewOrder = JSON.parse(
            localStorage.getItem('Review Order') || '{}'
          );
          if (reviewOrder) {
            const filteredCategories = this.categoriesList.filter(
              (category: { id: any }) => category.id === reviewOrder.categoryId
            );
              this.selectedCategory =  filteredCategories[0]
            this.addNewForm.controls['category'].setValue(filteredCategories[0]);
            const catalogProduct = JSON.parse(
              localStorage.getItem('RealEstateListingFormData') ?? '[]'
            );
            const filteredCatalog = catalogProduct.filter(
              (catalog: { address: any }) =>
                catalog.address === reviewOrder.address
            );
            this.listingForm.patchValue(filteredCatalog[0]);
            this.listAdsHorizontalImage = filteredCatalog[0]?.horizontalImage;
            this.ListAdsverticalImage = filteredCatalog[0]?.verticalImage;
            this.addNewForm.controls['platforms'].setValue(this.platforms);
            this.catalogProduct = catalogProduct;
            this.addNewForm.controls['platforms'].enable();
  
            const selectedCatalog = this.catalogProduct.find(
              (item: { address: any }) =>
                item.address === filteredCatalog[0]?.address
            )
            this.addNewForm.controls['itemCatalog'].setValue(selectedCatalog);
          }
        }
      }else{
         const orderId = params?.orderId;
         const catalogProduct = JSON.parse(
          localStorage.getItem('RealEstateListingFormData') ?? '[]'
        );
        const filteredCatalog = catalogProduct.filter(
          (catalog: { id: any }) =>catalog.id === orderId);
        this.listingForm.patchValue(filteredCatalog[0]);
        this.listAdsHorizontalImage = filteredCatalog[0]?.horizontalImage;
        this.ListAdsverticalImage = filteredCatalog[0]?.verticalImage;
        this.addNewForm.controls['category'].setValue(filteredCatalog[0]?.catelogCategory)
        this.addNewForm.controls['platforms'].setValue(this.platforms);
     
        if (!this.platformList.some((p: { id: any }) => p.id === this.platforms[0]?.id)) {
          this.platformList.push({
            id: this.platforms[0]?.id,
            label: this.platforms[0]?.name,
            icon: '',
          });
        }
        
        const today = new Date();
        const next7Days = new Date();
        next7Days.setDate(today.getDate() + 7);
        this.addNewForm.patchValue({
          
          price: filteredCatalog[0]?.price,
          marketingText: filteredCatalog[0]?.MarketingText,
          targetUrl: filteredCatalog[0]?.PropertyPage,
          dateRange: [today, next7Days],
          adName: `${filteredCatalog[0]?.id} | ${filteredCatalog[0]?.address}`,
        });
        this.addNewForm.controls['platforms'].enable();
        this.catalogProduct = catalogProduct;
        const selectedCatalog = this.catalogProduct.find(
          (item: { address: any }) => item.address === filteredCatalog[0]?.address
        );
        if (selectedCatalog?.address) {
          this.addNewForm.controls['itemCatalog'].setValue(selectedCatalog);
        } else {
          this.addNewForm.controls['itemCatalog'].setValue(''); 
        }
        
        
        
        this.fetchAddTemplateList();
        this.addTemplateForm.controls['addTemplate'].setValue(this.adTemplateList[0])
        this.selectdAddItemData = this.adTemplateList[0] ;
        this.addMoreAd()
     

      }

    
    });

    this.itemsList = [
      { name: 'Item 1', code: 'Item1' },
      { name: 'Item 2', code: 'Item2' },
      { name: 'Item 3', code: 'Item3' },
    ];



    const savedListingForm = localStorage.getItem('listingForm');
    const savedAddNewForm = localStorage.getItem('addNewForm');
    const reviewOrder = localStorage.getItem('Review Order');
    if (reviewOrder) {
      const orderObject = JSON.parse(reviewOrder);
      if (
        orderObject &&
        orderObject.platform &&
        orderObject.platform.length > 0
      ) {
        const addList = orderObject.platform[0]?.addList || [];
        const platform = orderObject.platform[0];
        this.newOrderplatforms = [platform];
        if (!this.platformList.some((p: { id: any }) => p.id === this.platforms[0]?.id)) {
          this.platformList.push({
            id: orderObject.platform[0]?.platformId,
            label: orderObject.platform[0]?.platformName,
            icon: '',
          });
        }
        this.adList = addList.map((add: { addId: any; label: any }) => ({
          id: add.addId,
          label: add.label,
          icon: '',
        }));
        this.activeAdItem = this.adList[0];
        this.activeItemChange(this.activeAdItem);
      }
    }
    if (savedListingForm) {
      this.listingForm.patchValue(JSON.parse(savedListingForm));
    }
    if (savedAddNewForm) {
      this.catalogProduct = JSON.parse(
        localStorage.getItem('RealEstateListingFormData') ?? '[]'
      );
      const newOrderObject = JSON.parse(savedAddNewForm);
      this.addNewForm.patchValue(newOrderObject);
      this.listAdsHorizontalImage = newOrderObject.itemCatalog.horizontalImage;
      this.ListAdsverticalImage = newOrderObject.itemCatalog.verticalImage;
      if (newOrderObject?.dateRange) {
        const [start, end] = newOrderObject.dateRange.map(
          (date: string | number | Date) => new Date(date)
        );
        this.addNewForm.controls['dateRange'].setValue([start, end]);
      }
    }
  }

  showAdTemplateDialog() {
    this.isSelectAdMenu = true;
  }
  showEditImageDialog() {
    this.isImageEdit = true;
  }
  showCreateAddsDialog() {
    this.fetchAddTemplateList();
    this.isSelectAdMenu = true;
    // if (this.adList.length < 2) {
    //   this.fetchAddTemplateList();
    //   this.isSelectAdMenu = true;
    // } else {
    //   this.messageService.add({
    //     severity: 'info',
    //     summary: 'Info Message',
    //     detail: 'You can add only two Ad at the moment. More Ads feature is coming soon.'
    //   });
    // }
  }

  onTemplateSelected(selectedValue: any): void {
    this.isLoadingVideo = true;
    setTimeout(() => {
      this.isLoadingVideo = false;
      this.selectdAddItemData = selectedValue;
    }, 3000);
   
  }

  addMoreAd() {
    const add = this.addTemplateForm.get('addTemplate')?.value;
    this.adList = [...this.adList, { id: add?.id, label: add?.name, icon: '' }];
    this.activeAdItem = this.adList[0];
    this.addTemplate(
      this.selectedPlatFormIndex != null
        ? this.selectedPlatFormIndex
        : this.platformList[0]?.id
    );
    this.steps.forEach((steps: { image: any }) => {
      this.selectdAddItem.push({ image: steps.image, selectedStatus: true });
    });
    this.isSelectAdMenu = false;
    this.cdr.detectChanges();
  }

  gotoReviewOrder() {
    let object = {
      categoryId: this.selectedCategory.id,
      itemId: this.listingForm.value.id,
      address: this.listingForm.value.address,
      modified: `John Doe ${getFormattedDateTime(new Date())}`,
      isInProgress: true,
      isActive: false,
      orderId: Date.now().toString().slice(-4),
      status: '<span class="badge bg-warning">In Progress</span>',
      platform: this.newOrderplatforms,
    };

    localStorage.setItem('Review Order', JSON.stringify(object));

    localStorage.setItem('listingForm', JSON.stringify(this.listingForm.value));
    localStorage.setItem('addNewForm', JSON.stringify(this.addNewForm.value));
    this.http.saveNewOrder(object);
    this._router.navigate(['/adacity/active-orders/review-order']);
  }

  showEditListingForm() {
    this.isEditListingFormVisible = true;
    // this.editItemLabel = 'Cancel';
  }
  hideEditListingForm() {
    this.isEditListingFormVisible = false;
  }

  editListingForm() {
    const id = this.listingForm.value.id;
    let catalogProduct = JSON.parse(
      localStorage.getItem('RealEstateListingFormData') ?? '[]'
    );
    const index = catalogProduct.findIndex((item: any) => item.id === id);
    if (index !== -1) {
      catalogProduct[index] = {
        ...catalogProduct[index],
        DatafeedListing: this.listingForm.value.DatafeedListing,
        agentName: this.listingForm.value.agentName,
        MLSNumber: this.listingForm.value.MLSNumber,
        address: this.listingForm.value.address,
        city: this.listingForm.value.city,
        State: this.listingForm.value.State,
        Zip: this.listingForm.value.Zip,
        Bedrooms: this.listingForm.value.Bedrooms,
        Bathrooms: this.listingForm.value.Bathrooms,
        HalfBaths: this.listingForm.value.HalfBaths,
        price: this.listingForm.value.price,
        DisplayPrice: this.listingForm.value.DisplayPrice,
        MarketingText: this.listingForm.value.MarketingText,
        YearBuilt: this.listingForm.value.YearBuilt,
        SQFT: this.listingForm.value.SQFT,
        WaterFront: this.listingForm.value.WaterFront,
        Luxury: this.listingForm.value.Luxury,
        PropertyPage: this.listingForm.value.PropertyPage,
        Notes: this.listingForm.value.Notes,
      };

      localStorage.setItem(
        'RealEstateListingFormData',
        JSON.stringify(catalogProduct)
      );
      this.isEditListingFormVisible = false;
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Update Real Estate Listing',
      });
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please Enter Valid Data.',
      });
    }
  }

  toggleCheck(product: any, index: number): void {
    const item = this.listAdsHorizontalImage[index];
    if (item) {
      const selectedCount = this.listAdsHorizontalImage.filter(
        (i: { flag: any }) => i.flag
      ).length;
      if (!item.flag && selectedCount >= 6) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Warning',
          detail: 'You can only select up to 6 images.',
        });
        return;
      }
      item.flag = !item.flag;
    }
  }

  showWarning(): void {
    this.messageService.add({
      severity: 'warn',
      summary: 'Warning',
      detail: 'Please select at least 6 image.',
    });
  }
  getSelectedCount(): number {
    if (
      this.listAdsHorizontalImage.filter((i: { flag: any }) => i.flag).length ==
      6
    ) {
      this.isLoading = true;
      setTimeout(() => {
        this.isLoading = false;
      }, 15000);
    }
    return this.listAdsHorizontalImage.filter((i: { flag: any }) => i.flag)
      .length;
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
      this.listAdsHorizontalImage.push({
        image: url,
        selectedOrientation: 'horizontal',
        flag: this.listAdsHorizontalImage.length <= 5 ? true : false,
      });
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

  onItemSelect($event: any) {
    this.fetchPlatForms()
    const today = new Date();
    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);
    const product = $event.value;
    const yearBuiltDate = new Date(product.YearBuilt);
    this.listAdsHorizontalImage = product.horizontalImage;
    this.ListAdsverticalImage = product.verticalImage;
    this.listingForm.patchValue({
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

    this.addNewForm.patchValue({
      price: product.price,
      marketingText: product.MarketingText,
      targetUrl: product.PropertyPage,
      dateRange: [today, next7Days],
      adName: `${product.id} | ${product.address}`,
    });
    this.addNewForm.controls['platforms'].enable();
  }

  onCategoryChange($event: any) {
    this.selectedCategory = $event.value;
    this.fetchItem()
    // this.catalogProduct = JSON.parse(
    //   localStorage.getItem('RealEstateListingFormData') ?? '[]'
    // );
  }

  onTabChange(event: any) {
    const tabEvent = event as TabViewChangeEvent;
    const selectedIndex = tabEvent.index;
    const selectedPlatform = this.platformList[selectedIndex];
    this.selectedPlatFormIndex = selectedPlatform.id;
  }
  activeItemChange(event: any) {
    this.activeAdItem = event;
    const reviewOrder = localStorage.getItem('Review Order');
    if (reviewOrder) {
      const orderObject = JSON.parse(reviewOrder);
      const platform = orderObject.platform[0];
      const addList = platform.addList || [];
      const selectedAd = addList.find(
        (add: { addId: number }) => add.addId === event.id
      );
      if (selectedAd) {
        this.addNewForm.patchValue({
          adName: selectedAd.adName,
          price: selectedAd.price,
          dateRange: [
            new Date(selectedAd.dateRange[0]),
            new Date(selectedAd.dateRange[1]),
          ],
          targetUrl: selectedAd.targetURL,
          marketingText: selectedAd.marketingText,
        });
      }
    }
  }

  fetchCategory() {
    this.http
      .getCategoryList()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        map(r => r.data)
      )
      .subscribe({
        next: (r) => {
          this.categoriesList = r
        },
        error: (e) => {
          console.error(e);
        }
      });
  }

  fetchPlatForms() {
    this.http
      .getPlatforms()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        map(r => r.data)
      )
      .subscribe({
        next: (r) => {
          this.platforms = r
        },
        error: (e) => {
          console.error(e);
        }
      });
  }


  fetchItem(){
    this.httpcatalog
      .getAllListing()
      .pipe(
        map((response:RealEstateListingResponse ) => {
          if(response.isSuccess){
           this.catalogProduct= response.data
           }else{
            this.alertMessage.showErrorMsg(response.message)
           }
        }),
        catchError((err) => {
             this.alertMessage.showError(err)
          return EMPTY;
        })
      )
      .subscribe();
  }

  fetchAddTemplateList() {
    this.http
      .getAdTemplate()
      .pipe(
        take(1),
        map((response: any) => {
          this.adTemplateList = response.filter(
            (item: { id: any }) =>
              !this.adList.some((ad: { id: any }) => ad.id === item.id)
          );
          this.isLoadingVideo = true;
          setTimeout(() => {
            this.isLoadingVideo = false;
          }, 3000);
          this.addTemplateForm
            .get('addTemplate')
            ?.setValue(this.adTemplateList[0] || null);
          this.selectdAddItemData = this.adTemplateList[0] || null;
        }),
        catchError((err) => {
          return EMPTY;
        })
      )
      .subscribe();
  }

  saveNewOrder() {
    let object = {
      categoryId: this.selectedCategory.id,
      itemId: this.listingForm.value.id,
      address: this.listingForm.value.address,
      modified: `John Doe ${getFormattedDateTime(new Date())}`,
      isInProgress: true,
      isActive: false,
      orderId: Date.now().toString().slice(-4),
      status: '<span class="badge bg-warning">In Progress</span>',
      platform: this.newOrderplatforms,
    };
    this.http.saveNewOrder(object);
    new Promise((resolve) => {
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Order has been saved successfully',
      });
      setTimeout(() => resolve(true), 1000);
    }).then(() => {
      this._router.navigate(['/adacity/active-orders/home'], {
        queryParams: { type: 0 },
      });
    });
  }

  onChipsAdd(event: any) {
    if (
      event.originalEvent === undefined ||
      event.originalEvent.selected === false
    ) {
      const platformName = event.itemValue.name;
      const index = this.platformList.findIndex(
        (chip: { label: any }) => chip.label === platformName
      );
      if (index >= 0) {
        this.platformList.splice(index, 1);
      }
    } else {
      const platformName = event?.itemValue?.name;
      const platformId = event?.itemValue?.id;
      if (platformName) {
        const exists = this.platformList.some(
          (chip: { label: string }) => chip.label === platformName
        );
        if (!exists) {
          this.platformList.push({
            id: platformId,
            label: platformName,
            icon: '',
          });
        }
      }
    }
    this.multiSelect.hide();
  }

  onChipsAllAdd($event: any, platform: any) {
    if ($event.checked === true) {
      platform.forEach((platform: { name: any; id: any }) => {
        const exists = this.platformList.some(
          (chip: { label: string }) => chip.label === platform.name
        );
        if (!exists) {
          this.platformList.push({
            label: platform.name,
            icon: '',
            id: platform.id,
          });
        }
      });
    } else {
      this.platformList = [];
    }
    this.multiSelect.hide();
  }

  addTemplate(id: any) {
    if (!this.newOrderplatforms) {
      this.newOrderplatforms = [];
    }
    const selectedTemplate = this.addTemplateForm.get('addTemplate')?.value;
    const existingPlatform = this.newOrderplatforms.find(
      (platform: { platformId: any }) => platform.platformId === id
    );
    const templateObject = {
      label: selectedTemplate.name,
      addId: selectedTemplate.id,
      adName: this.addNewForm.get('adName')?.value,
      price: this.addNewForm.get('price')?.value,
      date: formatDateRange(this.addNewForm.get('dateRange')?.value),
      dateRange: this.addNewForm.get('dateRange')?.value,
      targetURL: this.addNewForm.get('targetUrl')?.value,
      marketingText: this.addNewForm.get('marketingText')?.value,
      videoId: selectedTemplate.videoId,
      description: selectedTemplate.description,
      approximatedTotalClicks: selectedTemplate.click,
      approximatedTotalViews: selectedTemplate.views,
      approximatedTotalImpressions: selectedTemplate.impressions,
    };
    if (existingPlatform) {
      existingPlatform.addList.push(templateObject);
    } else {
      const platformObject = {
        platformId: id,
        platforms:
          '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">',
        platformName: this.platformList.find(
          (platform: { id: any }) => platform.id === id
        )?.label,
        addList: [templateObject],
      };
      this.newOrderplatforms.push(platformObject);
      this.addTemplateForm.reset();
      this.addTemplateForm.markAsPristine();
      this.addTemplateForm.markAsUntouched();
    }
  }

  updateAd() {
    const reviewOrder = localStorage.getItem('Review Order');
    if (reviewOrder) {
      const orderObject = JSON.parse(reviewOrder);
      const platform = orderObject.platform[0];
      const addList = platform.addList || [];
      const selectedAd = addList.find(
        (ad: { addId: number }) => ad.addId === this.activeAdItem.id
      );
      if (selectedAd) {
        selectedAd.addName = this.addNewForm.get('addName')?.value;
        selectedAd.price = this.addNewForm.get('price')?.value;
        selectedAd.date = formatDateRange(
          this.addNewForm.get('dateRange')?.value
        );
        selectedAd.targetURL = this.addNewForm.get('targetUrl')?.value;
        selectedAd.marketingText = this.addNewForm.get('marketingText')?.value;
        localStorage.setItem('Review Order', JSON.stringify(orderObject));
        const updateOrder = JSON.parse(
          localStorage.getItem('Review Order') ?? '[]'
        );
        const platform = updateOrder.platform[0];
        this.newOrderplatforms = [platform];
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: `Update ${selectedAd.label} Ad Successfully`,
        });
      } else {
        this.updateOrder();
      }
    } else {
      this.updateOrder();
    }
  }

  updateOrder() {
    if (this.activeAdItem) {
      for (const platform of this.newOrderplatforms) {
        const adToUpdate = platform.addList.find(
          (ad: { addId: any }) => ad.addId === this.activeAdItem.id
        );
        if (adToUpdate) {
          adToUpdate.addName = this.addNewForm.get('addName')?.value;
          adToUpdate.price = this.addNewForm.get('price')?.value;
          adToUpdate.date = formatDateRange(
            this.addNewForm.get('dateRange')?.value
          );
          adToUpdate.targetURL = this.addNewForm.get('targetUrl')?.value;
          adToUpdate.marketingText =
            this.addNewForm.get('marketingText')?.value;
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: `Update ${adToUpdate.label} Ad Successfully`,
          });

          break;
        }
      }
    }
  }

  back(){
    localStorage.removeItem('Review Order');
    localStorage.removeItem('listingForm');
    localStorage.removeItem('addNewForm');
    this._router.navigate(['/adacity/active-orders/home'])
  }
}
