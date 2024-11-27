import { inject, Injectable } from "@angular/core";
import { NgxUiLoaderService } from "ngx-ui-loader";

@Injectable({
  providedIn: "root",
})
export class LoaderService {
  private ngxService = inject(NgxUiLoaderService);

  start() {
    this.ngxService.startLoader('host');
  }

  stop() {
    this.ngxService.stopLoader('host');
  }
}
