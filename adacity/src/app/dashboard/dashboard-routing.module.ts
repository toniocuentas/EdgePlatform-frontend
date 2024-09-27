import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { ComingSoonComponent } from '../components/coming-soon/coming-soon.component';


const routes: Routes = [
    {
        path:'home',
        component:HomeComponent
    },
    // {
    //     path:'coming-soon',
    //     component:ComingSoonComponent
    // },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
