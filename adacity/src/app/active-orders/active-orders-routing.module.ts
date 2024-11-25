import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AddNewOrderComponent } from './add-new-order/add-new-order.component';
import { ReviewOrderComponent } from './review-order/review-order.component';
import { SidebarComponent } from 'app/components/sidebar/sidebar.component';

const routes: Routes = [

    {
        path: "",
        component: SidebarComponent,
        children: [
    {
        path: 'home',
        component:HomeComponent
    },
    {
        path: 'add-new-order',
        component:AddNewOrderComponent
    },
    {
        path: 'edit-order',
        component:AddNewOrderComponent
    },
    {
        path: 'review-order',
        component:ReviewOrderComponent
    },
]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ActiveOrdersRoutingModule { }