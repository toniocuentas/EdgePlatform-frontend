import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrimengModule } from './primeng.module';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { OrdersTableComponent } from './orders-table/orders-table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ComingSoonComponent } from './coming-soon/coming-soon.component';
import { InputComponent } from './input/input.component';
import { SelectComponent } from './select/select.component';
import { DatePickerComponent } from './date-picker/date-picker.component';
import { TextareaComponent } from './textarea/textarea.component';
import { CalendarModule } from 'primeng/calendar';
import { Checkbox } from 'primeng/checkbox';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { ProfilePanelComponent } from './profile-panel/profile-panel.component';
import { AutomationTableComponent } from './automation-table/automation-table.component';
import { AutomationTemplateComponent } from './automation-template/automation-template.component';
import { NgxUiLoaderModule } from "ngx-ui-loader";
import {CdkDropList, CdkDrag} from '@angular/cdk/drag-drop';

const exports = [
  SidebarComponent,
  HeaderComponent,
  FooterComponent,
  OrdersTableComponent,
  ComingSoonComponent,
  ReactiveFormsModule,
  InputComponent,
  SelectComponent,
  DatePickerComponent,
  TextareaComponent,
  CheckboxComponent,
  ProfilePanelComponent,
  AutomationTableComponent,
  AutomationTemplateComponent,
  NgxUiLoaderModule,
  CdkDropList,
  CdkDrag
  
];

@NgModule({
  declarations: [
    SidebarComponent,
    HeaderComponent,
    FooterComponent,
    OrdersTableComponent,
    ComingSoonComponent,
    InputComponent,
    SelectComponent,
    DatePickerComponent,
    TextareaComponent,
    CheckboxComponent,
    ProfilePanelComponent,
    AutomationTableComponent,
    AutomationTemplateComponent
  ],
  imports: [
    CommonModule,
    PrimengModule,
    FormsModule,
    ReactiveFormsModule,
    CalendarModule,
    NgxUiLoaderModule,
    CdkDropList,
    CdkDrag
  ],
  exports: [...exports]
})
export class SharedComponentsModule { }
