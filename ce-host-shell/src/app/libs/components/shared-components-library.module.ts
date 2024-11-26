import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HistoryComponent } from "./history/history.component";
import { TabsComponent } from "./tabs/tabs.component";
import { RouterModule } from "@angular/router";
import { LoginDialogueComponent } from "./login-dialogue/login-dialogue.component";
import { PrimengModule } from "../primeng.module";
import { ButtonComponent } from "./button/button.component";
import { ComingSoonComponent } from "./coming-soon/coming-soon.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HeaderComponent } from "./header/header.component";
import { OrdersTableComponent } from "./orders-table/orders-table.component";
import { InputComponent } from "./input/input.component";
import { SelectComponent } from "./select/select.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ProfilePanelComponent } from "./profile-panel/profile-panel.component";
import { AboutUsComponent } from "./about-us/about-us.component";
import { PrivacyPolicyComponent } from "./privacy-policy/privacy-policy.component";
import { TermsComponent } from "./terms/terms.component";
import { NgxUiLoaderModule } from "ngx-ui-loader";

const exports = [
  TabsComponent,
  HistoryComponent,
  LoginDialogueComponent,
  ButtonComponent,
  ComingSoonComponent,
  HeaderComponent,
  SidebarComponent,
  OrdersTableComponent,
  InputComponent,
  SelectComponent,
  FormsModule,
  ReactiveFormsModule,
  ProfilePanelComponent,
  NgxUiLoaderModule,
];

@NgModule({
  declarations: [
    HistoryComponent,
    TabsComponent,
    LoginDialogueComponent,
    ButtonComponent,
    ComingSoonComponent,
    HeaderComponent,
    SidebarComponent,
    OrdersTableComponent,
    InputComponent,
    SelectComponent,
    ProfilePanelComponent,
    AboutUsComponent,
    PrivacyPolicyComponent,
    TermsComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    PrimengModule,
    ReactiveFormsModule,
    FormsModule,
    NgxUiLoaderModule,
  ],
  exports: [...exports],
})
export class SharedComponentsLibraryModule {}
