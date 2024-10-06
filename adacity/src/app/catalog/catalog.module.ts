import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './pages/home/home.component';
import { CatalogRoutingModule } from './catalog-routing.module';
import { SharedComponentsModule } from '../components/shared-components.module';
import { PrimengModule } from '../components/primeng.module';
import { ReviewOrderComponent } from './pages/review-order/review-order.component';




@NgModule({
  declarations: [
    HomeComponent,
    ReviewOrderComponent
  ],
  imports: [
    CommonModule,
    CatalogRoutingModule,
    SharedComponentsModule,
    PrimengModule,
    
  
  ]
})
export class CatalogModule { }
