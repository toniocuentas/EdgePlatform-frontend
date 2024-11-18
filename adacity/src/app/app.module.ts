import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdacityModule } from './adacity/adacity.module';
import { PrimengModule } from './components/primeng.module';
import { SharedComponentsModule } from './components/shared-components.module';


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AdacityModule,
    AppRoutingModule,
    SharedComponentsModule,
    PrimengModule,
   
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
