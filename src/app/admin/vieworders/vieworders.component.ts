import { Component } from '@angular/core';
import { OrderService } from '../../service/order.service';

@Component({
  selector: 'app-vieworders',
  templateUrl: './vieworders.component.html',
  styleUrl: './vieworders.component.css'
})
export class ViewordersComponent {
  constructor(private orderservice:OrderService){}
     myorder:any;
     ngOnInit(){
     this.orderservice.getviewordersadmin().subscribe((res:any)=>{
      this.myorder=res;
     })
  }

}
