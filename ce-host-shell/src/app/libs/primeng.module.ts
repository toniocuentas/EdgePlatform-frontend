import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { SplitButtonModule } from 'primeng/splitbutton';
import { InputTextModule } from 'primeng/inputtext';
import { TabMenuModule } from 'primeng/tabmenu';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { CalendarModule } from 'primeng/calendar';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
// import { ChartModule } from 'primeng/chart';
import { ToastModule } from 'primeng/toast';
import { CardModule } from 'primeng/card';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { ProgressBarModule } from 'primeng/progressbar';
import { BadgeModule } from 'primeng/badge';
import { FileUploadModule } from 'primeng/fileupload';
import { AvatarModule } from 'primeng/avatar';
import { CheckboxModule } from 'primeng/checkbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputOtpModule } from 'primeng/inputotp';
import { Sidebar, SidebarModule } from 'primeng/sidebar';
import { Table, TableModule } from 'primeng/table';
import { InputSwitchModule } from 'primeng/inputswitch';
import { ImageModule } from 'primeng/image';
import { InputMaskModule } from 'primeng/inputmask';
import { OverlayPanelModule } from 'primeng/overlaypanel';

const modules = [
  AccordionModule,
  AutoCompleteModule,
  AvatarModule,
  CalendarModule,
  BreadcrumbModule,
  ButtonModule,
  ButtonModule,
  InputGroupModule,
  InputGroupAddonModule,
  ToolbarModule,
  SplitButtonModule,
  InputTextModule,
  InputIconModule,
  IconFieldModule,
  ToastModule,
  MenuModule,
  MenubarModule,
  TabMenuModule,
  DialogModule,
  DropdownModule,
  ConfirmDialogModule,
  // ChartModule,
  CardModule,
  InputTextareaModule,
  ProgressBarModule,
  BadgeModule,
  FileUploadModule,
  CheckboxModule,
  InputNumberModule,
  InputOtpModule,
  SidebarModule,
  TableModule,
  InputSwitchModule,
  ImageModule,
  InputMaskModule,
  OverlayPanelModule,
  
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  exports: [...modules]
})
export class PrimengModule { }