import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  EventEmitter,
  inject,
  OnInit,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { ActiveOrderService } from 'app/services/active-order.service';
import { MessageService } from 'primeng/api';
import { EMPTY, Observable, catchError, map, switchMap, take, takeWhile, timer } from 'rxjs';
import { TabViewChangeEvent } from 'primeng/tabview';
import { MultiSelect } from 'primeng/multiselect';
import { formatDateRange } from '@utils/date-utils';
import { LoaderService } from '@services/loader.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CatalogService } from '@services/catalog.service';
import { AlertService } from '@services/alert.service';
import { AdTemplate, TemplateResponse } from '@models/addTemplate';
import { DFImageModel } from '@models/catalog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { captureException as sentryCaptureException } from "@sentry/angular";

@Component({
  selector: 'app-add-new-order',
  templateUrl: './add-new-order.component.html',
  styleUrl: './add-new-order.component.scss',
  providers: [MessageService],
})
export class AddNewOrderComponent implements OnInit, AfterViewInit {
  @ViewChild('multiSelect') multiSelect!: MultiSelect;
  listingForm!: FormGroup;
  addNewForm!: FormGroup;
  addTemplateForm!: FormGroup;
  newOrderplatforms: any[] = [];
  reviewOrderplatforms: any[] = []
  isLoading: boolean = false;
  isVideoReady: boolean = false;
  noVideoInListing: boolean = true;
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
  orderId: any
  selectedVideoAddImage: any = [];
  renderVideoResponse: any
  createdVideoUrl: string = ''
  isShowCreatedVideo:boolean = false
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;
  isPlay: boolean = false;
  renderButton:boolean = false
  sanitizedVideoUrl: SafeResourceUrl = '';

  steps: any = [
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
    { image: 'assets/house.png', selectedStatus: true },
  ];
  @ViewChild('fileInput') fileInput!: ElementRef;
  platform: any = [];

  private destroyRef = inject(DestroyRef);

  images: DFImageModel[] = []

  selectedImages = []
  videoUrl: string|null = null;

  constructor(
    private cdr: ChangeDetectorRef,
    private _router: Router,
    private messageService: MessageService,
    private fb: FormBuilder,
    private http: ActiveOrderService,
    private loader: LoaderService,
    private route: ActivatedRoute,
    private httpcatalog: CatalogService,
    private alertMessage: AlertService
  ) {
    this.imagesTabList = [
      { label: 'Too long shorten.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Add descriptive words.', icon: 'pi pi-check-circle' },
      { label: 'Describe more features.', icon: 'pi pi-check-circle' },
      { label: 'Add number of baths/bedrooms.', icon: 'pi pi-times-circle' },
    ];

    this.activeImageTabList = this.imagesTabList[0];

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
  }
  ngOnInit(): void {
    this.fetchCategory();

    this.addNewForm.controls['platforms'].disable();

    this.listingForm = this.fb.group({
      DatafeedListing: [''],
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
      if (createOrderType != 'true') {
        this.editOrder = params?.orderId;
        if (this.editOrder) {
          const reviewOrder = JSON.parse(
            localStorage.getItem('Review Order') || '{}'
          );
          if (reviewOrder) {
            const filteredCategories = this.categoriesList.filter(
              (category: { id: any }) => category.id === reviewOrder.categoryId
            );
            this.selectedCategory = filteredCategories[0]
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
      } else {
        const reviewOrder = localStorage.getItem('Review Order');
        if (!reviewOrder) {
          this.orderId = params?.id;
          this.fetchItem()
          this.fetchById(this.orderId)
        }


        //  const catalogProduct = JSON.parse(
        //   localStorage.getItem('RealEstateListingFormData') ?? '[]'
        // );
        // const filteredCatalog = catalogProduct.filter(
        //   (catalog: { id: any }) =>catalog.id === orderId);
        // this.listingForm.patchValue(filteredCatalog[0]);
        // this.listAdsHorizontalImage = filteredCatalog[0]?.horizontalImage;
        // this.ListAdsverticalImage = filteredCatalog[0]?.verticalImage;
        // this.addNewForm.controls['category'].setValue(filteredCatalog[0]?.catelogCategory)
        // this.addNewForm.controls['platforms'].setValue(this.platforms);

        // if (!this.platformList.some((p: { id: any }) => p.id === this.platforms[0]?.id)) {
        //   this.platformList.push({
        //     id: this.platforms[0]?.id,
        //     label: this.platforms[0]?.name,
        //     icon: '',
        //   });
        // }

        // const today = new Date();
        // const next7Days = new Date();
        // next7Days.setDate(today.getDate() + 7);
        // this.addNewForm.patchValue({

        //   price: filteredCatalog[0]?.price,
        //   marketingText: filteredCatalog[0]?.MarketingText,
        //   targetUrl: filteredCatalog[0]?.PropertyPage,
        //   dateRange: [today, next7Days],
        //   adName: `${filteredCatalog[0]?.id} | ${filteredCatalog[0]?.address}`,
        // });
        // this.addNewForm.controls['platforms'].enable();
        // this.catalogProduct = catalogProduct;
        // const selectedCatalog = this.catalogProduct.find(
        //   (item: { address: any }) => item.address === filteredCatalog[0]?.address
        // );
        // if (selectedCatalog?.address) {
        //   this.addNewForm.controls['itemCatalog'].setValue(selectedCatalog);
        // } else {
        //   this.addNewForm.controls['itemCatalog'].setValue('');
        // }



        // this.fetchAddTemplateList();
        // this.addTemplateForm.controls['addTemplate'].setValue(this.adTemplateList[0])
        // this.selectdAddItemData = this.adTemplateList[0] ;
        // this.addMoreAd()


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
      this.fetchPlatForms()
      this.addNewForm.controls['platforms'].setValue(this.platforms);
      this.addNewForm.controls['platforms'].enable();
      const orderObject = JSON.parse(reviewOrder);
      if (
        orderObject &&
        orderObject.platform &&
        orderObject.platform.length > 0
      ) {
        const addList = orderObject.platform[0]?.addList || [];
        // const platform = orderObject.platform[0];
        // this.newOrderplatforms = [platform];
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
      const newOrderObject = JSON.parse(savedAddNewForm);
      console.log(newOrderObject)
      this.addNewForm.patchValue({
        marketingText: newOrderObject.marketingText,
        targetUrl: newOrderObject.targetUrl,
        adName: newOrderObject.adName,
        price: newOrderObject.price,
      })
      if (newOrderObject?.dateRange) {
        const [start, end] = newOrderObject.dateRange.map(
          (date: string | number | Date) => new Date(date)
        );
        this.addNewForm.controls['dateRange'].setValue([start, end]);
      }
    }
    localStorage.removeItem('Review Order');
    localStorage.removeItem('listingForm');
    localStorage.removeItem('addNewForm');
  }

  showAdTemplateDialog() {
    this.isSelectAdMenu = true;
  }
  showEditImageDialog() {
    this.isImageEdit = true;
  }
  showCreateAddsDialog() {
    this.fetchAddTemplateList()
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
    this.isVideoReady = true;
    setTimeout(() => {
      this.selectdAddItemData = selectedValue;
    }, 2000);

  }

  addMoreAd() {
    const add = this.addTemplateForm.get('addTemplate')?.value;
    this.adList = [...this.adList, { id: add?.platformID, label: add?.name, icon: '' }];
    this.activeAdItem = this.adList[0];
    // this.addTemplateReview(
    //   this.selectedPlatFormIndex != null
    //     ? this.selectedPlatFormIndex
    //     : this.platforms[0]?.platformID
    // );
    this.steps.forEach((steps: { image: any }) => {
      this.selectdAddItem.push({ image: steps.image, selectedStatus: true });
    });
    this.isSelectAdMenu = false;
    this.cdr.detectChanges();
    const totalBudegte = this.selectdAddItemData.ceAdFee + this.selectdAddItemData.minAdEngineBudget
    this.addNewForm.controls['price'].setValue(totalBudegte)


  }

  gotoReviewOrder() {
    this.addTemplate(
      this.selectedPlatFormIndex != null
        ? this.selectedPlatFormIndex
        : this.platforms[0]?.platformID
    );
    this.addTemplateReview(
      this.selectedPlatFormIndex != null
        ? this.selectedPlatFormIndex
        : this.platforms[0]?.platformID
    );
    const catalog = this.addNewForm.controls['itemCatalog'].value
    const category = this.addNewForm.controls['category'].value
    const formData = {
      orderTypeID: 1,
      budget: this.addNewForm.get('price')?.value,
      total: this.addNewForm.get('price')?.value,
      entityName: category.entityName,
      entityID: category.entityID,
      entityItemID: catalog.listingID,
      status: 10,
      orderPlatforms: this.newOrderplatforms
    }
    let object = {
      budget: this.addNewForm.get('price')?.value,
      total: this.addNewForm.get('price')?.value,
      address: this.listingForm.value.address,
      platform: this.reviewOrderplatforms,
    };

    //this.loader.start()
    this.http
      .create(formData)
      .pipe(
        map((response: any) => {
          //this.loader.stop()
          if (response.isSuccess) {
            //this.loader.stop()
            this.alertMessage.showSuccess(response)
            localStorage.setItem('Review Order', JSON.stringify(object));
            localStorage.setItem('listingForm', JSON.stringify(this.listingForm.value));
            localStorage.setItem('addNewForm', JSON.stringify(this.addNewForm.value));
            this._router.navigate(['/adacity/active-orders/review-order' ],{ queryParams: { orderId: response.data}});
          } else {
            setTimeout(()=>{
              this.alertMessage.showError(response)
            },500)
          }
        }),
        catchError((err) => {
          //this.loader.stop()
          setTimeout(()=>{
            this.alertMessage.showError(err)
          },500)
          sentryCaptureException(err);
          return EMPTY;
        })
      )
      .subscribe();
  }

  ngAfterViewInit() {
    if (this.videoPlayer && this.videoPlayer.nativeElement) {
      this.videoPlayer.nativeElement.load();
    }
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
    if (!this.listAdsHorizontalImage) {
      this.listAdsHorizontalImage = [];
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      const url = event.target.result;
      this.listAdsHorizontalImage.push({
        image: url,
        selectedOrientation: 'horizontal',
        flag: this.listAdsHorizontalImage.length <= 5,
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
    this.fetchById($event.value.listingID)
    const product = $event.value;
    this.listAdsHorizontalImage = product.horizontalImage;
    this.ListAdsverticalImage = product.verticalImage;
    const today = new Date();
    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);
    this.addNewForm.patchValue({
      dateRange: [today, next7Days],
      adName: `${product.agentID} | ${product.address}`,
    });

  }

  onCategoryChange($event: any) {
    this.selectedCategory = $event.value;
    this.fetchItem()
  }

  onTabChange(event: any) {
    const tabEvent = event as TabViewChangeEvent;
    const selectedIndex = tabEvent.index;
    const selectedPlatform = this.platformList[selectedIndex];
    this.selectedPlatFormIndex = selectedPlatform.id;
  }
  activeItemChange(event: any) {
    this.activeAdItem = event;
    // const reviewOrder = localStorage.getItem('Review Order');
    // if (reviewOrder) {
    //   const orderObject = JSON.parse(reviewOrder);
    //   const platform = orderObject.platform[0];
    //   const addList = platform.addList || [];
    //   const selectedAd = addList.find(
    //     (add: { addId: number }) => add.addId === event.id
    //   );
    //   if (selectedAd) {
    //     this.addNewForm.patchValue({
    //       adName: selectedAd.adName,
    //       price: selectedAd.price,
    //       dateRange: [
    //         new Date(selectedAd.dateRange[0]),
    //         new Date(selectedAd.dateRange[1]),
    //       ],
    //       targetUrl: selectedAd.targetURL,
    //       marketingText: selectedAd.marketingText,
    //     });
    //   }
    // }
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
          this.addNewForm.controls['category'].setValue(r[0]);
        },
        error: (e) => {
          console.error(e);
          sentryCaptureException(e);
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
          sentryCaptureException(e);
        }
      });
  }


  fetchItem() {
    this.httpcatalog
      .getAllListing()
      .pipe(
        map((response) => {
          if (response.isSuccess) {

            if (this.orderId) {
              const product = response.data.filter((item: any) =>
                item.listingID.toString() === this.orderId.toString());
              this.addNewForm.controls['itemCatalog'].setValue(product[0]);
              const today = new Date();
              const next7Days = new Date();
              next7Days.setDate(today.getDate() + 7);
              this.addNewForm.patchValue({
                dateRange: [today, next7Days],
                adName: `${product[0].agentID} | ${product[0].address}`,
              });
              this.fetchPlatForms()
            }
            this.catalogProduct = response.data

          } else {
            this.alertMessage.showErrorMsg(response.message)
            sentryCaptureException(response)
          }
        }),
        catchError((err) => {
          this.alertMessage.showError(err)
          sentryCaptureException(err)
          return EMPTY;
        })
      )
      .subscribe();
  }

  // getImages(id: number) {
  //   this.httpcatalog.getImageListByDF(id).pipe(
  //     takeUntilDestroyed(this.destroyRef),
  //     map(r => {
  //       return r.data.images.map(image => ({ ...image, isSelected: false, chosenOrder: 0 }));
  //     })
  //   ).subscribe({
  //     next: (images) => {
  //       this.images = images;
  //     },
  //     error: (error) => {
  //     }
  //   });
  // }

  getImages(id: number) {
    this.httpcatalog.getImageListByDF(id).pipe(
      takeUntilDestroyed(this.destroyRef),
      map(r => {
        return r.data.images.map((image) => ({
          ...image,
          isSelected: false,
        }));
      }),
      map(images => {
        return images.sort((a, b) => {
          if (a.orderNum > 0 && b.orderNum === 0) return -1; // Move selected images to the top
          if (a.orderNum === 0 && b.orderNum > 0) return 1; // Move unselected images to the bottom
          return a.orderNum - b.orderNum; // Sort selected images by their orderNum
        });
      })
    ).subscribe({
      next: (images) => {
        this.images = images;
        console.log(this.images); // Log the processed images to verify
      },
      error: (error) => {
        console.error('Error fetching images:', error);
        sentryCaptureException(error)
      }
    });
  }

  getImagesWithProcessing(id: number) {
    this.httpcatalog.getImageListByDF(id).pipe(
      takeUntilDestroyed(this.destroyRef),
      map(r => {
        //debugger
        console.log(r.data.images);
        // Map images and set isSelected, orderNum, and includeInVideo properties
        return r.data.images.map((image, index) => ({
          ...image,
          isSelected: index < 6, // Set true for the first 6 images, false for the rest
          orderNum: index < 6 ? index + 1 : 0, // Assign order numbers to the first 6 selected images
          includeInVideo: index < 6?true:image.includeInVideo // Include in video for the first 6 images
        }));
      }),
      map(images => {
        // Sort the images so that selected images appear at the top
        return images.sort((a, b) => {
          if (a.orderNum > 0 && b.orderNum === 0) return -1; // Move selected images to the top
          if (a.orderNum === 0 && b.orderNum > 0) return 1; // Move unselected images to the bottom
          return a.orderNum - b.orderNum; // Sort selected images by their orderNum
        });
      })
    ).subscribe({
      next: (images) => {
        this.images = images;
        console.log(this.images); // Log the processed images to verify
      },
      error: (error) => {
        console.error('Error fetching images:', error);
        sentryCaptureException(error)
      }
    });
  }

  getVideoUrl(id: number) {
    this.http.getEdgeVideoDetails(id).pipe(
      takeUntilDestroyed(this.destroyRef), // Automatically unsubscribe when the component is destroyed
      map((response: any) => {
        if (response.isSuccess) {
          this.renderVideoResponse = response.data.statusMessage;
          return response.data.videoEngineURL;
        } else {
          throw new Error(response.message); // Trigger the catchError block if the request is not successful
        }
      }),
      catchError((err) => {
        sentryCaptureException(err);
        this.alertMessage.showErrorMsg(err.message);
        return EMPTY; // Return an empty observable to complete the stream gracefully
      })
    ).subscribe({
      next: (videoUrl) => {
        if (!!videoUrl) {
          this.videoUrl = `${videoUrl}?t=${Date.now()}`;
          this.cdr.detectChanges(); // Force change detection
          if (this.videoPlayer?.nativeElement) {
            this.videoPlayer.nativeElement.src = this.videoUrl || '';
            this.videoPlayer.nativeElement.load();
          }
          this.noVideoInListing = false;

          // Call getImages with additional processing for images
          this.getImagesWithProcessing(id);
        } else {
          this.noVideoInListing = true;

          // Call getImages without additional processing
          this.getImages(id);
        }
      },
      error: (err) => {
        sentryCaptureException(err);
        this.noVideoInListing = true;
        this.getImages(id); // Fallback to default images
      }
    });
  }

  fetchById(listingID: number) {
    this.httpcatalog
      .getListingById(listingID)
      .pipe(
        map((response: any) => {
          if (response.isSuccess) {
            const product = response.data
            const yearBuiltDate = product.yearBuilt ? new Date(product.yearBuilt).getFullYear() : null;

            //this.getImages(product.dfListingID)
            this.getVideoUrl(product.dfListingID);
            this.listingForm.patchValue({
              DatafeedListing: product.datafeedListing == 1 ? true : false,
              agentName: product.agentID,
              MLSNumber: product.mlsNumber,
              address: product.address,
              city: product.city,
              State: product.state,
              Zip: product.zip,
              Bedrooms: product.bedrooms,
              Bathrooms: product.bathrooms,
              HalfBaths: product.halfBaths,
              price: product.price,
              DisplayPrice: product.displayPrice == 1 ? true : false,
              MarketingText: product.marketingText,
              YearBuilt: yearBuiltDate,
              SQFT: product.sqft,
              WaterFront: product.waterFront == 1 ? true : false,
              Luxury: product.luxury == 1 ? true : false,
              PropertyPage: product.propertyPage,
              Notes: product.notes,
            });
            this.addNewForm.patchValue({
              marketingText: product.marketingText,
              targetUrl: product.propertyPage,
            });
            this.addNewForm.controls['platforms'].enable();

          } else {
            this.alertMessage.showErrorMsg(response.message)
            sentryCaptureException(response)
          }
        }),
        catchError((err) => {
          this.alertMessage.showError(err)
          sentryCaptureException(err)
          return EMPTY;
        })
      )
      .subscribe();
  }

  fetchAddTemplateList() {
    this.http
      .getTemplateList()
      .pipe(
        take(1),
        map((response: TemplateResponse) => {
          this.adTemplateList = response.data.filter(
            (item: AdTemplate) =>
              !this.adList.some((ad: { id: any }) => ad.id === item.adTemplateID));
          this.addTemplateForm
            .get('addTemplate')
            ?.setValue(this.adTemplateList[0] || null);
          this.selectdAddItemData = this.adTemplateList[0] || null;

        }),

        catchError((err) => {
          this.alertMessage.showError(err)
          sentryCaptureException(err);
          return EMPTY;
        })
      )
      .subscribe();
  }

  saveNewOrder() {
    this.addTemplate(
      this.selectedPlatFormIndex != null
        ? this.selectedPlatFormIndex
        : this.platforms[0]?.platformID
    );
    const catalog = this.addNewForm.controls['itemCatalog'].value
    const category = this.addNewForm.controls['category'].value
    const formData = {
      orderTypeID: 1,
      budget: this.addNewForm.get('price')?.value,
      total: this.addNewForm.get('price')?.value,
      entityName: category.entityName,
      entityID: category.entityID,
      entityItemID: catalog.listingID,
      status: 10,
      orderPlatforms: this.newOrderplatforms
    }
    // this.loader.start()
    this.http
      .create(formData)
      .pipe(
        map((response: any) => {
          // this.loader.stop()
          debugger
          if (response.isSuccess) {
            // this.loader.stop()
            this.alertMessage.showSuccess(response)
            this._router.navigate(['/adacity/active-orders/home'])
          } else {
            this.alertMessage.showError(response)
          }
        }),
        catchError((err) => {
          // this.loader.stop()
          this.alertMessage.showError(err)
          sentryCaptureException(err);
          return EMPTY;
        })
      )
      .subscribe();


    // let object = {
    //   categoryId: this.selectedCategory.id,
    //   itemId: this.listingForm.value.id,
    //   address: this.listingForm.value.address,
    //   modified: `John Doe ${getFormattedDateTime(new Date())}`,
    //   isInProgress: true,
    //   isActive: false,
    //   orderId: Date.now().toString().slice(-4),
    //   status: '<span class="badge bg-warning">In Progress</span>',
    //   platform: this.newOrderplatforms,
    // };
    // this.http.saveNewOrder(object);
    // new Promise((resolve) => {
    //   this.messageService.add({
    //     severity: 'success',
    //     summary: 'Success',
    //     detail: 'Order has been saved successfully',
    //   });
    //   setTimeout(() => resolve(true), 1000);
    // }).then(() => {
    //   this._router.navigate(['/adacity/active-orders/home'], {
    //     queryParams: { type: 0 },
    //   });
    // });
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
    const existingPlatform = this.newOrderplatforms.find(
      (platform: { platformID: any }) => platform.platformID === id
    );
    const totalBudegte = this.selectdAddItemData.ceAdFee + this.selectdAddItemData.minAdEngineBudget
    const templateObject = {
      adCopy: this.addNewForm.get('marketingText')?.value,
      adCost: totalBudegte,
      status: "10",
      targetURL: this.addNewForm.get('targetUrl')?.value,
      adTemplateID: this.selectdAddItemData.adTemplateID,
      campaignName: this.addNewForm.get('adName')?.value,
      startDate: this.addNewForm.get('dateRange')?.value[0],
      endDate: this.addNewForm.get('dateRange')?.value[1],
      orderVideos: [
        {
          url: 'https://s3.amazonaws.com/video.creativeedge.tv/829107-10.mp4',
          videoTemplateID: 1,
          videoImages: [
            {
              mediaID: 2,
              orderNumber: 1
            }
          ]
        }
      ]
    };

    if (existingPlatform) {
      existingPlatform.orderAds.push(templateObject);
    } else {
      const platformObject = {
        platformID: id,
        orderAds: [templateObject],
      };
      this.newOrderplatforms.push(platformObject);
    }

    this.addTemplateForm.reset();
    this.addTemplateForm.markAsPristine();
    this.addTemplateForm.markAsUntouched();
  }


  addTemplateReview(id: any) {
    this.reviewOrderplatforms = this.reviewOrderplatforms || [];

    const totalBudget = (this.selectdAddItemData?.ceAdFee || 0) + (this.selectdAddItemData?.minAdEngineBudget || 0);
    const templateObject = {
      label: this.selectdAddItemData?.name || 'N/A',
      adName: this.addNewForm.get('adName')?.value || '',
      minAdEngineBudget: this.selectdAddItemData?.minAdEngineBudget || 0,
      ceAdFee: this.selectdAddItemData?.ceAdFee || 0,
      price: totalBudget,
      date: formatDateRange(this.addNewForm.get('dateRange')?.value) || '',
      dateRange: this.addNewForm.get('dateRange')?.value || '',
      targetURL: this.addNewForm.get('targetUrl')?.value || '',
      marketingText: this.addNewForm.get('marketingText')?.value || '',
      videoId: this.selectdAddItemData?.sampleVideoURL || '',
      description: this.selectdAddItemData?.description || '',
      approximatedTotalClicks: this.selectdAddItemData?.expectedClicks || 0,
      approximatedTotalViews: this.selectdAddItemData?.expectedViews || 0,
      approximatedTotalImpressions: this.selectdAddItemData?.expectedImpressions || 0,
    };


    const platformObject = {
      platformId: id,
      platforms:
        '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">',
      platformName: 'Youtube',
      addList: [templateObject],
    };
    this.reviewOrderplatforms.push(platformObject);
    this.addTemplateForm.reset();
    this.addTemplateForm.markAsPristine();
    this.addTemplateForm.markAsUntouched();

  }


  // updateAd() {
  //   const reviewOrder = localStorage.getItem('Review Order');
  //   if (reviewOrder) {
  //     const orderObject = JSON.parse(reviewOrder);
  //     const platform = orderObject.platform[0];
  //     const addList = platform.addList || [];
  //     const selectedAd = addList.find(
  //       (ad: { addId: number }) => ad.addId === this.activeAdItem.id
  //     );
  //     if (selectedAd) {
  //       selectedAd.addName = this.addNewForm.get('addName')?.value;
  //       selectedAd.price = this.addNewForm.get('price')?.value;
  //       selectedAd.date = formatDateRange(
  //         this.addNewForm.get('dateRange')?.value
  //       );
  //       selectedAd.targetURL = this.addNewForm.get('targetUrl')?.value;
  //       selectedAd.marketingText = this.addNewForm.get('marketingText')?.value;
  //       localStorage.setItem('Review Order', JSON.stringify(orderObject));
  //       const updateOrder = JSON.parse(
  //         localStorage.getItem('Review Order') ?? '[]'
  //       );
  //       const platform = updateOrder.platform[0];
  //       this.newOrderplatforms = [platform];
  //       this.messageService.add({
  //         severity: 'success',
  //         summary: 'Success',
  //         detail: `Update ${selectedAd.label} Ad Successfully`,
  //       });
  //     } else {
  //       this.updateOrder();
  //     }
  //   } else {
  //     this.updateOrder();
  //   }
  // }

  // updateOrder() {
  //   if (this.activeAdItem) {
  //     for (const platform of this.newOrderplatforms) {
  //       const adToUpdate = platform.addList.find(
  //         (ad: { addId: any }) => ad.addId === this.activeAdItem.id
  //       );
  //       if (adToUpdate) {
  //         adToUpdate.addName = this.addNewForm.get('addName')?.value;
  //         adToUpdate.price = this.addNewForm.get('price')?.value;
  //         adToUpdate.date = formatDateRange(
  //           this.addNewForm.get('dateRange')?.value
  //         );
  //         adToUpdate.targetURL = this.addNewForm.get('targetUrl')?.value;
  //         adToUpdate.marketingText =
  //           this.addNewForm.get('marketingText')?.value;
  //         this.messageService.add({
  //           severity: 'success',
  //           summary: 'Success',
  //           detail: `Update ${adToUpdate.label} Ad Successfully`,
  //         });

  //         break;
  //       }
  //     }
  //   }
  // }

  back() {
    localStorage.removeItem('Review Order');
    localStorage.removeItem('listingForm');
    localStorage.removeItem('addNewForm');
    this._router.navigate(['/adacity/active-orders/home'])
  }

  // drop(event: CdkDragDrop<any[]>) {
  //   moveItemInArray(this.images, event.previousIndex, event.currentIndex);
  //    console.log(this.images)
  //   this.images.forEach((image, index) => {
  //     image.orderNum = index + 1;

  //   });
  // }

  selectImage(index: number) {
    const selectedCount = this.images.filter(image => image.isSelected).length;

    // If trying to select more than 6 images, show a warning and return
    if (selectedCount >= 6 && !this.images[index].isSelected) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'You can only select up to 6 images.',
      });
      return;
    }

    const currentImage = this.images[index];
    currentImage.isSelected = !currentImage.isSelected;

    if (currentImage.isSelected) {
      currentImage.includeInVideo = true;

      // Assign the lowest available order number
      const usedOrders = this.images
        .filter(image => image.isSelected && image.orderNum > 0)
        .map(image => image.orderNum);

      let newOrder = 1;
      while (usedOrders.includes(newOrder)) {
        newOrder++;
      }
      currentImage.orderNum = newOrder; // Assign the lowest available order number
    } else {
      // Deselect the image and reset its orderNum
      currentImage.includeInVideo = false;
      currentImage.orderNum = 0;
    }

    // Sort the images so that selected images appear at the top
    this.images.sort((a, b) => {
      if (a.isSelected && !b.isSelected) return -1; // Selected images first
      if (!a.isSelected && b.isSelected) return 1;  // Unselected images last
      return a.orderNum - b.orderNum;               // Sort selected images by orderNum
    });

    console.log(this.images);
  }

  // selectImage(index: number) {
  //   const selectedCount = this.images.filter(image => image.isSelected).length;
  //   if (selectedCount >= 6 && !this.images[index].isSelected) {
  //     this.messageService.add({
  //       severity: 'warn',
  //       summary: 'Warning',
  //       detail: 'You can only select up to 6 images.',
  //     });
  //     return;
  //   }
  //   const currentImage = this.images[index];
  //   currentImage.isSelected = !currentImage.isSelected;

  //   if (currentImage.isSelected) {
  //     // Find the lowest available order number
  //     const usedOrders = this.images
  //       .filter(image => image.isSelected)
  //       .map(image => image.orderNum)
  //       .filter(order => order > 0);
  //     let newOrder = 1;
  //     while (usedOrders.includes(newOrder)) {
  //       newOrder++;
  //     }

  //     currentImage.orderNum = newOrder; // Assign the lowest available order number
  //   } else {
  //     const removedOrder = currentImage.orderNum;
  //     currentImage.orderNum = 0;

  //     // Reassign orders to fill gaps (optional if required)
  //     // this.images
  //     //     .filter(img => img.includeInVideo && img.chosenOrder > removedOrder)
  //     //     .sort((a, b) => a.chosenOrder - b.chosenOrder)
  //     //     .forEach(img => img.chosenOrder--);
  //   }

  //   console.log(this.images);
  // }

  //   toggleCheck(product: any, index: number): void {
  //   const item = this.listAdsHorizontalImage[index];
  //   if (item) {
  //     const selectedCount = this.listAdsHorizontalImage.filter(
  //       (i: { flag: any }) => i.flag
  //     ).length;
  //     if (!item.flag && selectedCount >= 6) {
  //       this.messageService.add({
  //         severity: 'warn',
  //         summary: 'Warning',
  //         detail: 'You can only select up to 6 images.',
  //       });
  //       return;
  //     }
  //     item.flag = !item.flag;
  //   }
  // }

  prevCallbackImagesSteps(prevCallback: any) {
    this.isVideoReady = false
    this.createdVideoUrl = ''
    prevCallback.emit()
  }

  onSubmitCreatedVideo(){
    this.isVideoReady = true
    this.isShowCreatedVideo = true
    this.renderButton = false
    this.isImageEdit = false;
  }

  onNext(nextCallback: any) {
    if (this.images.filter(image => image.isSelected).length == 6) {
      this.isVideoReady=false;
      const filterChosenImage = this.images.filter(
        image => image.isSelected
      );
      this.selectedVideoAddImage = filterChosenImage.map(image => ({
        ImageId: image.imageId,
        OrderNum: image.orderNum,
        includeInVideo: image.includeInVideo,
        rawPath: image.rawPath
      }));

      let maxChosenOrder = Math.max(...this.images.map((image: { orderNum: any; }) => image.orderNum || 0));
      console.log("Max chosen order: "+maxChosenOrder)
         // Assign incremental order to the rest of the images with chosenOrder 0
        this.images.forEach(image => {
          if (image.orderNum === 0) {
            image.orderNum = ++maxChosenOrder;
          }
        });
       console.log(this.images);
      const formData = {
        edgeListingImages: this.images.map(image => ({
          ImageId: image.imageId,
          OrderNum: image.orderNum,
          includeInVideo: image.includeInVideo
        }))
      };

      this.loader.start()
      this.http
        .updateEdgeListingImages(formData)
        .pipe(
          map((response: any) => {
            this.loader.stop()
            if (response.isSuccess) {
              this.loader.stop()
              this.alertMessage.showSuccess(response)
              nextCallback.emit()
            } else {
              this.alertMessage.showError(response)
            }
          }),
          catchError((err) => {
            this.loader.stop()
            this.alertMessage.showError(err)
            sentryCaptureException(err);
            return EMPTY;
          })
        )
        .subscribe();

    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please select at least 6 image.',
      });
    }

  }

  renderVideo(nextCallback: any) {
    const catalog = this.addNewForm.controls['itemCatalog'].value;
    const formData = {
      listingId: catalog.dfListingID,
      videoType: 10

    };
    this.http
      .createVideo(formData)
      .pipe(
        map((response: any) => {
          if (response.isSuccess) {
            this.renderButton = true
            this.pollForVideo(nextCallback, response.data.videoEngineURL);
          }
        }),
        catchError( err => {
          this.loader.stop();
          sentryCaptureException(err);
          return EMPTY;
        })
      )
      .subscribe();
  }

  pollForVideo(nextCallback: any, videoId: number) {
    timer(0, 5000)
      .pipe(
        switchMap(() => this.getCreatedVideo(videoId)),
        takeWhile((url) => !url, true),
        catchError(() => {
          this.loader.stop();
          return EMPTY;
        })
      )
      .subscribe((url) => {
        if (url) {
          this.videoUrl = `${url}?t=${Date.now()}`;
          // this.cdr.detectChanges(); // Force change detection
          // if (this.videoPlayer?.nativeElement) {
          //   this.videoPlayer.nativeElement.src = this.videoUrl || '';
          //   this.videoPlayer.nativeElement.load();
          // }
          nextCallback.emit();
        }
      });
  }

  getCreatedVideo(videoId:number): Observable<any> {
    const catalog = this.addNewForm.controls['itemCatalog'].value;
    return this.http.getEdgeVideoDetails(catalog.dfListingID).pipe(
      map((response: any) => {
        console.log(response.data.videoStatus);
        if(response.isSuccess){
          this.renderVideoResponse = response.data.statusMessage;
          if (response.data.videoStatus===6) {
            this.isVideoReady = true;
            this.videoUrl =  `${response.data.videoEngineURL}?t=${Date.now()}`;
            this.cdr.detectChanges(); // Force change detection
            setTimeout(() => {
                if (this.videoPlayer && this.videoPlayer.nativeElement) {
                  this.videoPlayer.nativeElement.load();
                  this.videoPlayer.nativeElement.play();
                }
             }, 1000);
            return response.data.videoEngineURL;
          } else {
            throw new Error('Video not yet ready');
          }
      }
      else{
        this.alertMessage.showErrorMsg(response.message);
        sentryCaptureException(response);
      }
      }),
      catchError(err => {
        sentryCaptureException(err);
        this.loader.stop();
        return EMPTY;
      })
    );
  }

  onDialogHide() {
    this.isVideoReady = false
    this.renderButton = false
    this.stepActive = 0;
    //debugger
    this.fetchById(this.orderId);
  }

  toggleVideo() {
    if (this.videoPlayer && this.videoPlayer.nativeElement) {
      const video = this.videoPlayer.nativeElement;
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    }
  }
}
