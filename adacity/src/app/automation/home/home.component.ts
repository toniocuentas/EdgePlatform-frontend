import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  isComingSoon: boolean = true;
  guideKeys:any =[{icon:'pi pi-ellipsis-v', label:'View more option'}];
  
  backFromComingSoon() {
    // this.isComingSoon = false;
  }
}
