import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  input,
} from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';

@Component({
  selector: 'app-orders-table',
  templateUrl: './orders-table.component.html',
  styleUrl: './orders-table.component.scss',
})
export class OrdersTableComponent {
  @ViewChild('menu') menu!: Menu;
  itemsMenu: MenuItem[] | undefined;
  @Input() data: any[] = [];
  @Input() rows: number = 5;
  @Input() paginator: boolean = true;
  @Input() rowsPerPageOptions: Array<number> = [5, 10, 20];
  @Input() columns: any[] = [];
  @Input() expandcolumn: any[] = [];
  @Input() showSelectAll: boolean = false;
  @Input() showActions: boolean = false;
  @Input() showEditIcon: boolean = false;
  @Input() showAddIcon: boolean = false;
  @Input() showEyeIcon: boolean = false;
  @Input() showMaximizeIcon: boolean = false;
  @Input() showMenuIcon: boolean = false;
  @Input() showSyncIcon: boolean = false;
  @Input() expandTable: boolean = false;
  @Input() checkedAll: boolean = false;
  @Output() clickRow: EventEmitter<boolean> = new EventEmitter();
  @Output() clickAddIcon: EventEmitter<boolean> = new EventEmitter();
  @Output() clickEditIcon: EventEmitter<boolean> = new EventEmitter();
  @Output() clickViewIcon: EventEmitter<boolean> = new EventEmitter();
  @Output() clickSyncIcon: EventEmitter<boolean> = new EventEmitter();
  @Output() clickInProgressItem: EventEmitter<boolean> = new EventEmitter();
  @Output() clickArchiveItem: EventEmitter<any> = new EventEmitter();
  selectedItem: any;
  constructor(private _router: Router) {}
  ngOnInit(): void {
    this.itemsMenu = [
      {
        items: [
          {
            label: 'Archive',
            icon: 'pi pi-folder-open',
            command: () => this.archiveItem(),
          },
        ],
      },
    ];
  }
  pageChange(event: any) {}
  reviewOrder(product: any) {
    localStorage.setItem('reviewOrderItem', JSON.stringify(product));
    this._router.navigate(['/adacity/catalog/review-order']);
  }

  openDetails(product: any) {
    this.clickRow.emit(product);
  }

  onClickAdd() {
    this.clickAddIcon.emit();
  }
  onClickEdit(product: any) {
    this.clickEditIcon.emit(product);
  }

  onClickSync() {
    this.clickSyncIcon.emit();
  }
  onClickView(product: any) {
    this.clickViewIcon.emit(product);
  }
  getCellContent(col: any, product: any): string {
    if (col.field === 'address') {
      if (product.isInProgress || product.isActive) {
        return product.orderId + ' | ' + product[col.field];
      }
    }

    if (col.field === 'platforms') {
      if (product.platform && Array.isArray(product.platform)) {
        return product.platform
          .map((platform: any) => platform.platforms)
          .join(' ');
      } else if (product.platforms) {
        return product.platforms;
      }
    }
    return product[col.field] || '';
  }

  onMenuClick(event: MouseEvent, item: any) {
    this.menu.toggle(event);
    this.selectedItem = item;
  }

  archiveItem() {
    this.clickArchiveItem.emit(this.selectedItem);
  }
}
