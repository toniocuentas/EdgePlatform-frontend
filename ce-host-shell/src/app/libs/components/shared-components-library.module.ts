import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryComponent } from './history/history.component';
import { NavigatorComponent } from './navigator/navigator.component';
import { TabsComponent } from './tabs/tabs.component';
import { RouterModule } from '@angular/router';
import { LoginDialogueComponent } from './login-dialogue/login-dialogue.component';

const exports = [
  TabsComponent,
  NavigatorComponent,
  HistoryComponent,
  LoginDialogueComponent
];

@NgModule({
  declarations: [
    HistoryComponent,
    NavigatorComponent,
    TabsComponent,
    LoginDialogueComponent    
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [...exports]
})
export class SharedComponentsLibraryModule { }
