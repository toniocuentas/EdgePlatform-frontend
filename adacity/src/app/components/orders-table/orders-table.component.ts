import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orders-table',
  templateUrl: './orders-table.component.html',
  styleUrl: './orders-table.component.scss'
})
export class OrdersTableComponent {
  @Input() data: any;
  @Input() rows: number = 5;
  @Input() paginator: boolean = true;
  @Input() rowsPerPageOptions: Array<number> = [5, 10, 20];
  @Input() columns: any[] = [];
  @Input() showSelectAll: boolean = false;
  @Input() showActions: boolean = false;
  @Input() showEditIcon: boolean = false;
  @Input() showAddIcon: boolean = false;
  @Input() showEyeIcon: boolean = false;
  @Input() showMaximizeIcon: boolean = false;
  @Input() showMenuIcon: boolean = false;
  @Output() clickRow: EventEmitter<boolean> = new EventEmitter();
  checkedAll:boolean = false;
  constructor(private _router:Router) { }
  pageChange(event: any) {

  }
  reviewOrder(product: any) {
    localStorage.setItem('reviewOrderItem', JSON.stringify(product));
    this._router.navigate(['/adacity/catalog/review-order'])
  }

  openDetails(){
    this.clickRow.emit(true);
  }

}
