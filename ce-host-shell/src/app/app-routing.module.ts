import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { loadRemoteModule } from '@angular-architects/module-federation';

const routes: Routes = [
  {
    path:'',
    redirectTo:'home',
    pathMatch:'full'
  },
  {
    path:'home',
    component: HomeComponent
  },
  {
    path:'ce-auth-client',
    loadChildren:()=>{
      return loadRemoteModule({
        type:'module',
        remoteEntry:"http://localhost:4001/remoteEntry.js",
        exposedModule:"./AuthModule"
      }).then(m => m.AuthModule).catch(err => console.log(err));
    }
  },
  {
    path:'adacity',
    loadChildren:()=>{
      return loadRemoteModule({
        type:'module',
        remoteEntry:"http://localhost:4002/remoteEntry.js",
        exposedModule:"./AdacityModule"
      }).then(m => m.AdacityModule).catch(err => console.log(err));
    }
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
