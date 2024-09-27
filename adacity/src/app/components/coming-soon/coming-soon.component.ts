import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-coming-soon',
  templateUrl: './coming-soon.component.html',
  styleUrl: './coming-soon.component.scss'
})
export class ComingSoonComponent {

  currentUrl: string;
  active:any
  @Output() backButtonClick: EventEmitter<boolean> = new EventEmitter();
  constructor(private router: Router) {
    this.currentUrl = this.router.url;
    console.log(this.currentUrl);
  
    if (this.currentUrl === '/adacity/archive-orders/home') {
      this.active = 'archive-orders'; 
    } else {
      this.active = 'dashboard'; 
    }
  }


  backFromComingSoon(){
    this.backButtonClick.emit();
  }
  
}
