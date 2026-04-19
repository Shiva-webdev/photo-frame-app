import { Component } from '@angular/core';
import { CartserviceService } from '../../cartservice.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
constructor(private cart:CartserviceService){}
my:any;
ngOnInit(){
  this.cart.getcartitems().subscribe((res:any)=>{
    this.my=res;
  })
}
}
