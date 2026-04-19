import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../service/product.service';
import { CartComponent } from '../cart/cart.component';
import { CartserviceService } from '../../cartservice.service';
import { WishlistService } from '../../service/wishlist.service';
import { OrderService } from '../../service/order.service';
import { Conditional } from '@angular/compiler';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent {
reqid:any;
product:any;

constructor(private row:ActivatedRoute, private service:ProductService,private cart:CartserviceService,private wishlist:WishlistService,private ordermy:OrderService,private orderService:OrderService ){}
ngOnInit(){
  this.reqid=this.row.snapshot.paramMap.get("id");
  this.product=this.service.getproductbyid(this.reqid);
  console.log(this.product)
}
result:any;
cartNow(obj:any){
  this.result=this.cart.addtocart(obj);
  alert(this.result);
}
wishresult:any;
wishlistNow(obj:any){
this.wishresult=this.wishlist.addtowishlist(obj);
alert(this.wishresult)
}

orderany:any;
order(obj:any){
  this.orderany=this.ordermy.orderNow({...obj});
  alert(this.orderany)
}
orders:any;
address:any;
phone:number=0;
email:any;
placeorder(){
  this.orders={...this.product,
  username:localStorage.getItem("userloggedin"),
  address:this.address,
  phone:this.phone,
  email:this.email
}
this.result=this.orderService.orderNow(this.orders)
	alert(this.result);
}

}


