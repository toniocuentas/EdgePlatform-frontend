import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api'; 

@Injectable({
  providedIn: 'root',
})
export class AlertService {

  constructor(
    private messageService: MessageService,
    private _router:Router
    
    )
  
  
  {}

  // Success Toast with response object
  showSuccess(res: any) {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: res.message, life: 1000 });
  }

  // Error Toast with response object
  showError(res: any) {
    if(res.status == 401){
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Session Expired', life: 1000 });
         localStorage.removeItem('token');
         this._router.navigate(['/home']);
    }else{
      this.messageService.add({ severity: 'error', summary: 'Error', detail: res.message, life: 1000 });
    }
  }

  // Success Toast with custom message
  showSuccessMsg(message: any) {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: message, life: 1000 });
  }

  // Error Toast with custom message
  showErrorMsg(message: any) {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: message, life: 1000 });
  }
}
