import { Component } from '@angular/core';
import { OrderService } from '../../service/order.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent {
  constructor(private orderservice:OrderService){}
   myorder:any;
   ngOnInit(){
   this.orderservice.getOrdersByUsername(localStorage.getItem("userloggedin")).subscribe((res:any)=>{
    this.myorder=res;
   })
}
}
