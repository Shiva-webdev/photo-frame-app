import { Component } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-viewproducts',
  templateUrl: './viewproducts.component.html',
  styleUrl: './viewproducts.component.css'
})
export class ViewproductsComponent {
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
