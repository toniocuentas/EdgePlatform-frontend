import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';  // Import BrowserAnimationsModule

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdacityModule } from './adacity/adacity.module';
import { PrimengModule } from './components/primeng.module';
import { SharedComponentsModule } from './components/shared-components.module';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { HttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AdacityModule,
    AppRoutingModule,
    ToastModule,
    SharedComponentsModule,
    PrimengModule,
  ],
  providers: [MessageService ,HttpClient],
  bootstrap: [AppComponent]
})
export class AppModule { }
