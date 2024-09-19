import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryComponent } from './history/history.component';
import { NavigatorComponent } from './navigator/navigator.component';
import { TabsComponent } from './tabs/tabs.component';
import { RouterModule } from '@angular/router';
import { LoginDialogueComponent } from './login-dialogue/login-dialogue.component';
import { PrimengModule } from '../primeng.module';
import { ButtonComponent } from './button/button.component';

const exports = [
  TabsComponent,
  NavigatorComponent,
  HistoryComponent,
  LoginDialogueComponent,
  ButtonComponent
];

@NgModule({
  declarations: [
    HistoryComponent,
    NavigatorComponent,
    TabsComponent,
    LoginDialogueComponent,
    ButtonComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    PrimengModule
  ],
  exports: [...exports]
})
export class SharedComponentsLibraryModule { }
