import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdacityRoutingModule } from './adacity-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from 'app/interceptors/token.interceptor';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AdacityRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideHttpClient(withInterceptors([authInterceptor]))
  ],
})
export class AdacityModule { }
