import { Injectable } from '@angular/core';
import { NgxUiLoaderService } from 'ngx-ui-loader';


@Injectable({
  providedIn: 'root'
})
export class LoaderService {
   isLoader:boolean = false


  constructor(
    private ngxService: NgxUiLoaderService,
    ) {
      
    }


    start() {
        this.ngxService.startLoader('adacity')
      }
    
      stop() {
        this.ngxService.stopLoader('adacity')
      }
    
}