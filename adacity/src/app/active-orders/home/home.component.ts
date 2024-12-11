import { Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ActiveOrderService } from '@services/active-order.service';
import { MenuItem, MessageService } from 'primeng/api';
import { EMPTY, catchError, firstValueFrom, map, take } from 'rxjs';
import { DriverService } from '@services/driver.service';
import { formatDate, getFormattedDateTime } from '@utils/date-utils';
import { GetAllOrderResponse } from '@models/order';
import { LoaderService } from '@services/loader.service';
import { AlertService } from '@services/alert.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { captureException as sentryCaptureException } from "@sentry/angular";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  isSkipped: boolean = false;
  activeIndex: number = 0;
  filteredProducts: any[] = [];
  productsArray:any[]=[]
  products: any;
  isAddEasyOrderVisible: boolean = false;
  isDetailsVisible: boolean = false;
  isStartNewOrderMenu: boolean = false;
  isComingSoon: boolean = false;
  selectedOrderTemplate: any;
  easyOrderList: any;
  items: MenuItem[] | undefined;
  activeItem: any;
  extendOrder: any = '';
  searchKeyword: string = '';
  budget: any[] = [
    { name: '$250' },
    { name: '$350' },
    { name: '$450' },
    { name: '$550' },
  ];
  orderstabs: any[] = [
    // { count: 4, status: 'Bulk' },
    { count: 0, status: 'In-Progress' },
    { count: 0, status: 'Active' },
    { count: 0, status: 'Completed' },
    { count: 0, status: 'Archive' },
  ];

  guideKeys: any = [
    { icon: 'pi pi-eye', label: 'View Order' },
    { icon: 'pi pi-window-maximize', label: 'Extend Order' },
    { icon: 'pi pi-sync', label: 'Rerun Order' },
  ];
  tableColumns = [
    { field: 'platformLogo', header: 'Platform(s)' },
    { field: 'address', header: 'Address' },
    // { field: 'date', header: 'Date' },
    { field: 'status', header: 'Status' },
    { field: 'modifiedDate', header: 'Modified' },
  ];

  expandtableColumns = [
    { field: 'bulkOrderId', header: 'Name' },
    { field: 'status', header: 'Status' },
  ];
  orderTemplates = [
    { name: 'Real Estate Listing - Youtube only', code: 'T1' },
    // { name: 'Template 2', code: 'T2' }
  ];
  easyOrderColumns = [
    { field: 'agent', header: 'Agent Name' },
    { field: 'agent', header: 'Address' },
    { field: 'city', header: 'City' },
    { field: 'price', header: 'Price' },
  ];

  private destroyRef = inject(DestroyRef)
  isLoading = false;

  constructor(
    private _router: Router,
    private driver: DriverService,
    private route: ActivatedRoute,
    private http: ActiveOrderService,
    private messageService: MessageService,
    private loader:LoaderService,
    private alertMessage:AlertService
  ) {
    new Promise(async (resolve) => {
      const { type } = await firstValueFrom(this.route.queryParams);
      this.activeIndex = type !== undefined ? parseInt(type, 10) : 0;
      setTimeout(() => resolve(true));
    }).then(() => {
      if (this.activeIndex !== undefined && !isNaN(this.activeIndex)) {
        this.setActiveTab(this.activeIndex);
      } else {
        this.setActiveTab(0);
      }
    });
  }
  ngOnInit() {
  //  this.fetchProduct();
    // this.updateTabCounts();
    this.fetchOrders(1)
    this.fetchCounts()
    const skipChoice = sessionStorage.getItem('skipAddOrder');
    this.isSkipped = skipChoice === 'true';
    this.route.queryParams.subscribe((params: any) => {
      if (!!params?.isFromAddIcon) {
        this.showStartNewOrderMenuDialog();
      }
    });
    localStorage.removeItem('orderData');
    this.items = [
      {
        label: 'Youtube',
        icon: 'pi pi-youtube',
        data: [
          {
            label: 'Ad-1',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
          {
            label: 'Ad-2',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
          {
            label: 'Ad-3',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
          {
            label: 'Ad-4',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
        ],
      },
      {
        label: 'Facebook',
        icon: 'pi pi-facebook',
        data: [
          {
            label: 'Ad-1',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
          {
            label: 'Ad-2',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
          {
            label: 'Ad-3',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
        ],
      },

      {
        label: 'Instagram',
        icon: 'pi pi-instagram',
        data: [
          {
            label: 'Ad-1',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
          {
            label: 'Ad-2',
            clicks: 600,
            views: 300,
            impressions: 5000,
            dateRange: '01/01/2024 - 01/15/2024',
            bugdetAmount: '$250',
          },
        ],
      },
    ];

    this.activeItem = this.items[0];
  }

  setActiveTab(index: number): void {
    // Disabling Completed and Archive tabs
    if (index === 3 || index === 2) {
      return
    }

    this.activeIndex = index;
    if (!this.productsArray || !Array.isArray(this.productsArray)) {
      this.filteredProducts = [];
      return;
    }
    switch (index) {
      // case 0:
      //   this.filteredProducts = this.products.filter(product => product.isInProgress || product.isComplete || product.isActive);
      //   break;

      case 0:

        // const newOrderData = localStorage.getItem('New Order');
        // this.filteredProducts = newOrderData
        //   ? JSON.parse(newOrderData).filter(
        //       (order: { isInProgress: boolean }) => order.isInProgress === true
        //     )
        //   : [];
        // this.filteredProducts = this.productsArray.filter(p => p.orderStatus === 1);
        this.fetchOrders(1)
        break;
      case 1:
    //  this.filteredProducts = this.productsArray.filter(p => p.orderStatus === 2);
        this.fetchOrders(3)

        break;
      case 2:
        const isCompleted = localStorage.getItem('completeOrder');
        this.filteredProducts = isCompleted
          ? JSON.parse(isCompleted).filter(
              (order: { isCompleted: boolean }) => order.isCompleted === true
            )
          : [];

        break;
      default:
        this.filteredProducts = [];
        break;
    }
    this.filterBySearchKeyword();
    this.updateTabCounts();
}

  searchTable(): void {
    if (!this.searchKeyword.trim()) {
      this.setActiveTab(this.activeIndex);
    } else {
      this.filterBySearchKeyword();
    }
  }
  filterBySearchKeyword(): void {
    if (this.searchKeyword.trim()) {
      this.filteredProducts = this.filteredProducts.filter((product) =>
        Object.values(product).some((value) =>
          String(value).toLowerCase().includes(this.searchKeyword.toLowerCase())
        )
      );
    }
  }

  updateTabCounts(): void {
    const newOrderData = localStorage.getItem('New Order');
    const filteredProducts = newOrderData ? JSON.parse(newOrderData) : [];
    const completedOrderData = localStorage.getItem('completeOrder');
    const filteredCompleteOrderData = completedOrderData ? JSON.parse(completedOrderData) : [];
    // this.orderstabs[1].count = filteredProducts.filter((product: { isInProgress: boolean }) => product.isInProgress === true).length;
    // this.orderstabs[2].count = filteredProducts.filter((product: { isActive: boolean }) => product.isActive === true).length;
    // this.orderstabs[0].count = this.products.length;
    // this.orderstabs[3].count = this.products.filter((product: { isComplete: any; }) =>product.isComplete).length;

    // this.orderstabs[0].count = filteredProducts.filter(
    //   (product: { isInProgress: boolean }) => product.isInProgress === true
    // ).length;
    // this.orderstabs[1].count = filteredProducts.filter(
    //   (product: { isActive: boolean }) => product.isActive === true
    // ).length;

    this.orderstabs[2].count = 0


    // filteredCompleteOrderData.filter(
    //   (product: { isCompleted: boolean }) => product.isCompleted === true
    // ).length;

  }

  showAddListingDialog() {
    this.isStartNewOrderMenu = false;
    localStorage.removeItem('Review Order');
    localStorage.removeItem('listingForm');
    localStorage.removeItem('addNewForm');
    this._router.navigate(['adacity/active-orders/add-new-order']);
  }
  showAddEasyOrderDialog() {
    this.isStartNewOrderMenu = false;
    this.isAddEasyOrderVisible = true;
  }
  showDetailsDialog() {
    this.isDetailsVisible = true;
  }
  showStartNewOrderMenuDialog() {
    const skipChoice = sessionStorage.getItem('skipAddOrder');
    if (skipChoice == 'skip') {
      this.isStartNewOrderMenu = false;
      this._router.navigate(['adacity/active-orders/add-new-order']);
    } else {
      this.isStartNewOrderMenu = true;
    }
  }
  onActiveItemChange(event: MenuItem) {
    this.activeItem = event;
  }

  onSelectRow($event: any) {
    this.extendOrder = $event;

    if (this.extendOrder?.platform && this.extendOrder.platform.length > 0) {
      const platform = this.extendOrder.platform[0];
      this.items = [];

      this.items?.push({
        id: platform.platformId,
        label: platform.platformName,
        icon: 'pi pi-youtube',
      });

      this.activeItem = this.items?.[0];
    }

    if (this.extendOrder && this.extendOrder.platform?.[0]?.addList) {
      this.extendOrder.platform[0].addList.forEach((item: any) => {
        if (item.dateRange && item.dateRange.length === 2) {
          item.dateRange[0] = new Date(item.dateRange[0]);
          item.dateRange[1] = new Date(item.dateRange[1]);
        }
      });
    }
    this.showDetailsDialog();
  }

  onClickViewIcon(order: any) {
    this._router.navigate(['/adacity/active-orders/review-order'], {
      queryParams: {
        isViewSingleOrder: true,
        type: this.activeIndex,
        orderId: order.orderId,
      },
    });
  }
  onClickSync() {
    const orderId = Date.now().toString().slice(-4);
    this.extendOrder.platform.forEach((platform: any) => {
      platform.addList.forEach((item: any) => {
        if (item.dateRange?.length === 2) {
          const [start, end] = item.dateRange;
          item.date = `${formatDate(start)} - ${formatDate(end)}`;
        }
        if (item.price) {
          item.price = item.price;
        }
      });
    });
    this.extendOrder.modified = `John Doe ${getFormattedDateTime(new Date())}`;
    this.extendOrder.orderId = orderId;
    this._router.navigate(['/adacity/active-orders/review-order'], {
      queryParams: {
        isFromSync: true,
        type: this.activeIndex,
        extendOrder: true,
        order: JSON.stringify(this.extendOrder),
      },
    });
    this.isDetailsVisible = false;
  }

  onClickUseWebsite() {
    this.isComingSoon = true;
  }
  backFromComingSoon() {
    this.isComingSoon = false;
  }

  gotoAddMoreListing() {
    this._router.navigate(['/adacity/catalog/home'], {
      queryParams: { isFromAddMoreListing: true },
    });
  }
  handleSkipChange(event: any) {
    this.isSkipped = event.checked;
    sessionStorage.setItem('skipAddOrder', this.isSkipped.toString());
    if (this.isSkipped) {
    }
  }

  fetchOrders(status:number) {
    this.isLoading = true
    this.http
      .getOrderList(status)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        map(r => r.data??[]),
      )
      .subscribe({
        next: (r) => {
          this.productsArray = r
          this.filteredProducts =r
          // this.orderstabs[1].count = r.filter(p => p.orderStatus === 2).length;
          console.log(r)
          this.isLoading = false
        },
        error: (err) => {
          this.isLoading = false
          this.alertMessage.showError(err);
          sentryCaptureException(err);
        }
      });
  }

  fetchCounts() {
    // this.isLoading = true
    this.http
      .getOrderCount()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        map(r => r.data),
      )
      .subscribe({
        next: (r) => {
          this.orderstabs[0].count = r["1"];
          this.orderstabs[1].count = r["2"];
          // this.isLoading = false
        },
        error: (err) => {
          // this.isLoading = false
          this.alertMessage.showError(err);
          sentryCaptureException(err);
        }
      });
  }

  // fetchProduct() {
  //   this.http
  //     .getProduct()
  //     .pipe(
  //       take(1),
  //       map((response: any) => {
  //         this.products = response[0];
  //         localStorage.setItem('completeOrder', JSON.stringify(this.products))
  //       }),
  //       catchError((err) => {
  //         const error = err.error?.message || 'An unknown error occurred';
  //         console.log('Error', error);
  //         return EMPTY;
  //       })
  //     )
  //     .subscribe();
  // }

  onClickArchiveItem($event: any) {
    console.log($event);
  }


  onDeleteItem($event: any) {
    const storedOrders = localStorage.getItem('New Order');
    if (storedOrders) {
      const orders = JSON.parse(storedOrders);
      const index = orders.findIndex((order: { orderId: any }) => order.orderId === $event.orderId);
      if (index !== -1) {
        orders.splice(index, 1);
        localStorage.setItem('New Order', JSON.stringify(orders));
        if(this.activeIndex == 0){
          this.filteredProducts = orders.filter((order: { isInProgress: boolean }) => order.isInProgress === true);
          // this.orderstabs[0].count = this.filteredProducts.length;
        }else{
          this.filteredProducts = orders.filter((order: { isActive: boolean }) => order.isActive === true);
          this.orderstabs[1].count = this.filteredProducts.length;
        }


        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'In-Progress Order deleted successfully!',
          life: 3000
        });
      }
    }
  }
  ngOnDestroy(): void {
    localStorage.removeItem('Review Order');
  }
}
