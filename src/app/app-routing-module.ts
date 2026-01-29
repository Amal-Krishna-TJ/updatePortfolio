import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Admin } from './admin/admin';
import { authGuard } from './guards/auth-guard';
import { Login } from './log_reg/login/login';

const routes: Routes = [
  {
    path: 'about',
    loadChildren: () =>
      import('./about/about-module').then(m => m.AboutModule)
  },
  {
    path: 'contact',
    loadChildren: () =>
      import('./contact/contact-module').then(m => m.ContactModule)
  },
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard]
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    redirectTo: 'about',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
