import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  order:any[]=[];
  orderNow(obj:any){
    this.order.push(obj);
    return "order success"
  }


 getOrdersByUsername(user:any){
      return of(this.order.filter((obj:any)=>obj.username==user));
     }

     
     getviewordersadmin(){
  return of(this.order)
     }
}

