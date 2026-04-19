import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
wishlist:any[]=[];
addtowishlist(obj:any){
  console.log(obj)
  this.wishlist.push(obj)
  return "wishlist added"
}
  getwishlistitem(){
    return of(this.wishlist)
  }
}
