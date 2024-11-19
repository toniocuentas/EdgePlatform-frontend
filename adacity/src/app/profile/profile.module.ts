import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileSettingsComponent } from './profile-settings/profile-settings.component';
import { ProfileRoutingModule } from './profile-routing.module';
import { SharedComponentsModule } from '../components/shared-components.module';
import { PrimengModule } from '../components/primeng.module';
import { OnboardingComponent } from './onboarding/onboarding.component';



@NgModule({
  declarations: [
    ProfileSettingsComponent,
    OnboardingComponent
  ],
  imports: [
    CommonModule,
    ProfileRoutingModule,
    SharedComponentsModule,
    PrimengModule
    
  ]
})
export class ProfileModule { }
