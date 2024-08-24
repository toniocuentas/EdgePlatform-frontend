import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabsComponent } from '../components/tabs/tabs.component';
import { NavigatorComponent } from '../components/navigator/navigator.component';
import { HistoryComponent } from '../components/history/history.component';
import { RouterModule } from '@angular/router';


const exports = [
  TabsComponent,
  NavigatorComponent,
  HistoryComponent
];
@NgModule({
  declarations: [
    TabsComponent,
    NavigatorComponent,
    HistoryComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [...exports]
})
export class SharedModule { }
