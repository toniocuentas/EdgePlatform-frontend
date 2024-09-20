import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { ActiveOrdersRoutingModule } from './active-orders-routing.module';
import { SharedComponentsModule } from '../components/shared-components.module';
import { PrimengModule } from '../components/primeng.module';



@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    CommonModule,
    ActiveOrdersRoutingModule,
    SharedComponentsModule,
    PrimengModule
  ]
})
export class ActiveOrdersModule { }
