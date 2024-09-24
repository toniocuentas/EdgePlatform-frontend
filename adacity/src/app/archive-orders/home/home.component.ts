import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  products: any;
  tableColumns = [
    { field: 'platforms', header: 'Platforms' },
    { field: 'address', header: 'Address' },
    { field: 'date', header: 'Date' },
    { field: 'status', header: 'Status' },
    { field: 'modified', header: 'Modified' },
    { field: 'action', header: 'Action' },
  ];
  ngOnInit() {
    this.products = [
      { platforms: '<img class="icons-small" src="icons/facebook.png" alt="facebook"><img class="icons-small" src="icons/instagram.png" alt="facebook"><img class="icons-small" src="icons/youtube.png" alt="facebook">', address: 'Test Address 1', date: '03 Feb 22 - 14 Feb 22', status: '<span class="badge bg-warning">Submitted</span>', modified:'Marlbell - 8/23/2024', action:'<i class="text-primary pi pi-eye mx-2"></i><i class="text-primary pi pi-window-maximize mx-2"></i><i class="text-primary pi pi-ellipsis-v mx-2" pTooltip="Test" tooltipPosition="Top"></i>' }
    ];

  }
}
