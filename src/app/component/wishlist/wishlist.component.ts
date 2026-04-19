import { Component } from '@angular/core';
import { WishlistService } from '../../service/wishlist.service';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent {
constructor(private wish:WishlistService){}
wishitems:any;
ngOnInit(){
  this.wish.getwishlistitem().subscribe((res:any)=>{
    this.wishitems=res;
    console.log(this.wishitems)
  })
}
}
