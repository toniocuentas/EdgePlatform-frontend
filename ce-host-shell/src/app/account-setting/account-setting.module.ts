import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SettingComponent } from './setting/setting.component';
import { BillingComponent } from './billing/billing.component';
import { AccountRoutingModule } from './account-routing.module';
import { PrimengModule } from '../libs/primeng.module';
import { NotificationComponent } from './notification/notification.component';
import { SharedComponentsLibraryModule } from '../libs/components/shared-components-library.module';





@NgModule({
  declarations: [
    SettingComponent,
    BillingComponent,
    NotificationComponent,
  ],
  imports: [
    CommonModule,
    AccountRoutingModule,
    PrimengModule,
    SharedComponentsLibraryModule
]
})
export class AccountSettingModule { }
