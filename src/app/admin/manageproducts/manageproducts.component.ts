import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../service/product.service';

@Component({
  selector: 'app-manageproducts',
  templateUrl: './manageproducts.component.html',
  styleUrl: './manageproducts.component.css'
})
export class ManageproductsComponent {
     constructor(private service:ProductService){}
products:any;
 ngOnInit(){
  this.service.getframes().subscribe((res:any)=>{
    this.products=res;
  })
 }
 result:any;
 deletenow(pdid:any){
  this.result=this.service.deleteproduct(pdid);
  alert(this.result)
 }
 dummy={
  id:'',
  title:'',
  price:'',
  image:''
 }
 
 updateNow(obj:any){
  this.dummy=obj;
  
 }
 updateproductnow(){
  this.result=this.service.updateproduct(this.dummy);
 }
}
