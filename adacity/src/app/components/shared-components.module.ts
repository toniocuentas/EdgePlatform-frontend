import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrimengModule } from './primeng.module';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { OrdersTableComponent } from './orders-table/orders-table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ComingSoonComponent } from './coming-soon/coming-soon.component';

const exports = [
  SidebarComponent,
  HeaderComponent,
  FooterComponent,
  OrdersTableComponent,
  ComingSoonComponent,
  ReactiveFormsModule
];

@NgModule({
  declarations: [
    SidebarComponent,
    HeaderComponent,
    FooterComponent,
    OrdersTableComponent,
    ComingSoonComponent
  ],
  imports: [
    CommonModule,
    PrimengModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [...exports]
})
export class SharedComponentsModule { }
