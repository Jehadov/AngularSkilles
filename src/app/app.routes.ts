import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { App } from './app';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'Home', component: Home },
  {path: 'About', component: AboutUs},
  {path: 'Contact', component: ContactUs},
];
