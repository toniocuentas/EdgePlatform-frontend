import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { ComingSoonComponent } from './libs/components/coming-soon/coming-soon.component';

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
  // {
  //   path:'coming-soon',
  //   component: ComingSoonComponent
  // },
  {
    path: 'account',
    loadChildren: () => import('./account-setting/account-setting.module').then(m => m.AccountSettingModule)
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
        // remoteEntry:"https://adacity-dev.web.app/remoteEntry.js",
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
