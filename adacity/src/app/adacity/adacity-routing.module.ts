import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    {
        path: 'catalog',
        loadChildren: () => import('../catalog/catalog.module').then(m => m.CatalogModule)
    },
    {
        path: 'active-orders',
        loadChildren: () => import('../active-orders/active-orders.module').then(m => m.ActiveOrdersModule)
    },
    {
        path: 'archive-orders',
        loadChildren: () => import('../archive-orders/archive-orders.module').then(m => m.ArchiveOrdersModule)
    },
    {
        path: 'profile',
        loadChildren: () => import('../profile/profile.module').then(m => m.ProfileModule)
    },
    {
        path: 'dashboard',
        loadChildren: () => import('../dashboard/dashboard.module').then(m => m.DashboardModule)
    },
    {
        path: 'automation',
        loadChildren: () => import('../automation/automation.module').then(m => m.AutomationModule)
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AdacityRoutingModule { }
