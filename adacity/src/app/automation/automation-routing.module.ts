import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router'
import { HomeComponent } from './home/home.component';
import { AddNewRuleComponent } from "./add-new-rule/add-new-rule.component";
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
            path: 'add-new-rule',
            component:AddNewRuleComponent
          },
          {
            path: 'edit-rule/:id',
            component:AddNewRuleComponent
          }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AutomationRoutingModule { }
