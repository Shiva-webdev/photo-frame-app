import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartserviceService {
     cart:any[]=[];
     addtocart(my:any){
      this.cart.push(my);
      return "cart added"
     }
     
     getcartitems(){
      return of(this.cart);
     }
     getcartlength(){
      return this.cart.length;
     }
}
