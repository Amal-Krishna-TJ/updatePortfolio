import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutRoutingModule } from './about-routing-module';
import { Profiles } from './profiles/profiles';
import { Skills } from './skills/skills';
import { About } from './about';
import { FormsModule } from '@angular/forms';
import { AboutHome } from './about-home/about-home';


@NgModule({
  declarations: [
    Profiles,
    Skills,
    About,
    AboutHome,
  ],
  imports: [
    CommonModule,
    AboutRoutingModule,
    FormsModule
  ]
})
export class AboutModule { }
