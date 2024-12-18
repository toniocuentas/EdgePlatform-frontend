import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdacityRoutingModule } from './adacity-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from 'app/interceptors/token.interceptor';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AdacityRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()), 
  {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true,
  },
  ],
})
export class AdacityModule { }
