import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Email } from './email/email';
import { Contact } from './contact';
import { ContactHome } from './contact-home/contact-home';

const routes: Routes = [
  {
    path: '',
    component: Contact,
    children: [
      { path: 'home', component: ContactHome },
      { path: 'email', component: Email },
      { path: 'location', component: Location }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContactRoutingModule { }
