import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './Pages/home/home.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { SharedComponentsModule } from '../components/shared-components.module';

@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    CommonModule,
    SharedComponentsModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
