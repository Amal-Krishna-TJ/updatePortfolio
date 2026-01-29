import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Skills } from './skills/skills';
import { Profiles } from './profiles/profiles';
import { AboutHome } from './about-home/about-home';
import { About } from './about';

const routes: Routes = [
  {
    path: '',
    component: About,
    children: [
      { path: 'home', component: AboutHome },
      { path: 'profiles', component: Profiles },
      { path: 'skills', component: Skills }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AboutRoutingModule { }
