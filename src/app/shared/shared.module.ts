import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';



@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    Footer,
    Navbar
  ],
  exports: [
    Footer,
    Navbar
  ]
})
export class SharedModule { }
