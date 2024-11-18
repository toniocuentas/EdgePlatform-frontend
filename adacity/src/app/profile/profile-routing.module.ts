import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfileSettingsComponent } from './profile-settings/profile-settings.component';
import { SidebarComponent } from 'app/components/sidebar/sidebar.component';

const routes: Routes = [

  {
    path: "",
    component: SidebarComponent,
    children: [
    {
        path:'profile-settings',
        component: ProfileSettingsComponent
    }
  ]
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileRoutingModule { }
