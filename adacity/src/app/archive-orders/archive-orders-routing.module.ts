import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ComingSoonComponent } from '../components/coming-soon/coming-soon.component';
import { SidebarComponent } from 'app/components/sidebar/sidebar.component';

const routes: Routes = [

    {
        path: "",
        component: SidebarComponent,
        children: [

    {
        path: 'home',
        component:HomeComponent
    }
]

}
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ArchiveOrdersRoutingModule { }