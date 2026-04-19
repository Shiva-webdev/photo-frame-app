import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../service/product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  constructor(private router:Router,private service:ProductService){}
frames:any;
ngOnInit(){
  this.service.getframes().subscribe((res)=>{
    this.frames=res
  })
}
getdetails(id:number){
  this.router.navigateByUrl('/dashboard/details/'+id)
}

}
