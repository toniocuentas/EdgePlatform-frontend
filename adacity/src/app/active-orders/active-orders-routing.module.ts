import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AddNewOrderComponent } from './add-new-order/add-new-order.component';

const routes: Routes = [
    {
        path: 'home',
        component:HomeComponent
    },
    {
        path: 'add-new-order',
        component:AddNewOrderComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ActiveOrdersRoutingModule { }