import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../service/product.service';

@Component({
  selector: 'app-addproducts',
  templateUrl: './addproducts.component.html',
  styleUrl: './addproducts.component.css'
})
export class AddproductsComponent {
  productForm:FormGroup=new FormGroup({});
constructor(private fb:FormBuilder, private service:ProductService){
  this.productForm=this.fb.group({
       id:['',Validators.required],
      title:['',Validators.required],
      price:['',Validators.required],
      image:['',Validators.required]
  })
}
addnow(){
    this.service.addProducts(this.productForm.value);
  }
}
