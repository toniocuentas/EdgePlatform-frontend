import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BillingComponent } from './billing/billing.component';
import { SettingComponent } from './setting/setting.component';
import { NotificationComponent } from './notification/notification.component';
import { SidebarComponent } from '../libs/components/sidebar/sidebar.component';
const routes: Routes = [
  
  {
    path: '',
    redirectTo: 'account-setting',
    pathMatch: 'full'
  },
  {
    path: 'account-setting',
    component: SettingComponent
  },
  {
    path: 'notification',
    component: NotificationComponent
  },
  {
    path: 'billing',
    component: BillingComponent
  }
      
    

  ];
  
  

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRoutingModule { }
