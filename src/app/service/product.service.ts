import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  photoframes=[
    {id:1,title:"White Wooden Photo frame", price:1199,image:"assets/photo7.jpg"},
    {id:2,title:"Personalized Photo Frames for Wall Hanging (17 Images) in One Photo Frame (Frame Size 10X14 Inches)", price:999,image:"assets/photo7.jpg"},
    {id:3,title:"White Wooden Photo frame", price:799,image:"assets/photo6.jpg"},
    {id:4,title:"White Wooden Photo frame", price:999,image:"assets/photo5.jpg"},
    {id:5,title:"Table Photo Frame", price:999,image:"assets/photo4.jpg"},
    {id:6,title:"LED Photo Frames", price:450,image:"assets/photo3.jpg"},
    {id:7,title:"Amara Wooden Photo Frame - Set Of Seven",price:449, image:"assets/photo2.jpg"},
    {id:8,title:"Table Top Photo Frame by PrintPosters.in",price:650, image:"assets/photo8.jpg"},
    {id:9,title:"Buy Classic Photo Frame",price:650, image:"assets/photo9.jpg"}
  ]
  getframes(){
    return of(this.photoframes)
  }
  getproductbyid(pid:any){
 var reqproduct=this.photoframes.find(p=>p.id==pid)
 return reqproduct
  }
  addProducts(obj:any){
    this.photoframes.push(obj);
  }
  deleteproduct(pdid:any){
    var index=this.photoframes.findIndex(p=>p.id==pdid)
      if(index!=-1){
        this.photoframes.splice(index,1);
        return 'product deleted'
      }else{
        return 'something went wrong'
      }
  }
  updateproduct(obj:any){
    var index=this.photoframes.findIndex((x:any)=>x.id==obj.id);
    if(index!=-1){
      this.photoframes.splice(index,1,obj)
      return "successfully update"
    }else{
      return "oops something went wrong"
    }
  }
}
