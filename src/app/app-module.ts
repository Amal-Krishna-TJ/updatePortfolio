import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Admin } from './admin/admin';
import { FormsModule } from '@angular/forms';
import { Login } from './log_reg/login/login';
import { HoverHighlight } from './directives/hover-highlight';
import { CardShadow } from './directives/card-shadow';
import { PopUpCard } from './directives/pop-up-card';

@NgModule({
  declarations: [
    App,
    Admin,
    Login,
    HoverHighlight,
    CardShadow,
    PopUpCard
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterOutlet,
    RouterLink,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
