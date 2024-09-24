import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArchiveOrdersRoutingModule } from './archive-orders-routing.module';
import { HomeComponent } from './home/home.component';
import { SharedComponentsModule } from '../components/shared-components.module';
import { PrimengModule } from '../components/primeng.module';



@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    CommonModule,
    ArchiveOrdersRoutingModule,
    SharedComponentsModule,
    PrimengModule
  ]
})
export class ArchiveOrdersModule { }
