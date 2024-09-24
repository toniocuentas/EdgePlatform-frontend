import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { ActiveOrdersRoutingModule } from './active-orders-routing.module';
import { SharedComponentsModule } from '../components/shared-components.module';
import { PrimengModule } from '../components/primeng.module';
import { AddNewOrderComponent } from './add-new-order/add-new-order.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    HomeComponent,
    AddNewOrderComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ActiveOrdersRoutingModule,
    SharedComponentsModule,
    PrimengModule,
  ]
})
export class ActiveOrdersModule { }
