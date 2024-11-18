import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { SidebarComponent } from 'app/components/sidebar/sidebar.component';


const routes: Routes = [
  {
    path: "",
    component: SidebarComponent,
    children: [

    {
        path:'home',
        component:HomeComponent
    },

  ]
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
