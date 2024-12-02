import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api'; 

@Injectable({
  providedIn: 'root',
})
export class AlertService {

  constructor(private messageService: MessageService) {}

  // Success Toast with response object
  showSuccess(res: any) {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: res.message, life: 3000 });
  }

  // Error Toast with response object
  showError(res: any) {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: res.message, life: 3000 });
  }

  // Success Toast with custom message
  showSuccessMsg(message: any) {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: message, life: 3000 });
  }

  // Error Toast with custom message
  showErrorMsg(message: any) {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: message, life: 3000 });
  }
}
