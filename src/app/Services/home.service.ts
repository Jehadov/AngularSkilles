import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Homeservice {
  constructor(){
      

  }
  message: string = "the home Service works!";
}
