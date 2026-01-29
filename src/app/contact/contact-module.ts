import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ContactRoutingModule } from './contact-routing-module';
import { Email } from './email/email';
import { Location } from './location/location';
import { Contact } from './contact';
import { FormsModule } from '@angular/forms';
import { ContactHome } from './contact-home/contact-home';


@NgModule({
  declarations: [
    Email,
    Location,
    Contact,
    ContactHome
  ],
  imports: [
    CommonModule,
    ContactRoutingModule,
    FormsModule
  ]
})
export class ContactModule { }
