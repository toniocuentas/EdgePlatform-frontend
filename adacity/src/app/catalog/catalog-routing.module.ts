import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ReviewOrderComponent } from './pages/review-order/review-order.component';

const routes: Routes = [
    {
        path:'home',
        component:HomeComponent
    },
    {
        path:'review-order',
        component:ReviewOrderComponent
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CatalogRoutingModule { }
