import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryComponent } from './history/history.component';
import { NavigatorComponent } from './navigator/navigator.component';
import { TabsComponent } from './tabs/tabs.component';
import { RouterModule } from '@angular/router';

const exports = [
  TabsComponent,
  NavigatorComponent,
  HistoryComponent
];

@NgModule({
  declarations: [
    HistoryComponent,
    NavigatorComponent,
    TabsComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [...exports]
})
export class SharedComponentsLibraryModule { }
