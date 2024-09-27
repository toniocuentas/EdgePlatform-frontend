import { Component } from '@angular/core';
import { Router } from '@angular/router';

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
    { field: 'modified', header: 'Modified' }
  ];
  isComingSoon: boolean = true;

  guideKeys:any =[{icon:'pi pi-ellipsis-v', label:'View more option'}];
  constructor(private _router:Router){}
  ngOnInit() {
    this.products = [
      // { platforms: '<img class="icons-small mx-1" src="icons/facebook.png" alt="facebook"><img class="icons-small mx-1" src="icons/instagram.png" alt="facebook"><img class="icons-small mx-1" src="icons/youtube.png" alt="facebook">', address: 'Test Address 1', date: '03 Feb 22 - 14 Feb 22', status: '<span class="badge bg-warning">Submitted</span>', modified:'Marlbell - 8/23/2024' }
    ];

  }
  backFromComingSoon(){
    // this.isComingSoon = false;
    // this._router.navigate(['/adacity/active-orders/home'])
  }
}
