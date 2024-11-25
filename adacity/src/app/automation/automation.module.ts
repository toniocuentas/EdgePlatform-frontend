import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { SharedComponentsModule } from '../components/shared-components.module';
import { PrimengModule } from '../components/primeng.module';
import { AutomationRoutingModule } from './automation-routing.module';
import { AddNewRuleComponent } from './add-new-rule/add-new-rule.component';
import { UpdateFrequencyComponent } from './update-frequency/update-frequency.component';



@NgModule({
  declarations: [
    HomeComponent,
    AddNewRuleComponent,
    UpdateFrequencyComponent
  ],
  imports: [
    CommonModule,
    AutomationRoutingModule,
    SharedComponentsModule,
    PrimengModule
  ]
})
export class AutomationModule { }
