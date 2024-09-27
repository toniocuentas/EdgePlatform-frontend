import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  constructor(private location: Location) { }

  isComingSoon: boolean = false;
  guideKeys:any =[{icon:'pi pi-eye', label:'View'},{icon:'pi pi-window-maximize', label:'Extend Order'},{icon:'pi pi-sync', label:'Rerun Order'}];
  goBack(): void {
    this.location.back();
  }

  backFromComingSoon(){
    this.isComingSoon = false;
  }
}
