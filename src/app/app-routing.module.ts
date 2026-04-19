import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './component/login/login.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ProductsComponent } from './component/products/products.component';
import { DetailsComponent } from './component/details/details.component';
import { CartComponent } from './component/cart/cart.component';
import { WishlistComponent } from './component/wishlist/wishlist.component';
import { OrdersComponent } from './component/orders/orders.component';
import { AdmindashboardComponent } from './admin/admindashboard/admindashboard.component';
import { ViewproductsComponent } from './admin/viewproducts/viewproducts.component';
import { ManageproductsComponent } from './admin/manageproducts/manageproducts.component';
import { ViewordersComponent } from './admin/vieworders/vieworders.component';
import { AddproductsComponent } from './admin/addproducts/addproducts.component';
import { HomeComponent } from './component/home/home.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  {path: 'dashboard', component: DashboardComponent,
    children:
      [
      {path:'products',component:ProductsComponent}, 
      {path:'details/:id' ,component:DetailsComponent},
      {path:'cart',component:CartComponent},
      {path:'wishlist',component:WishlistComponent},
      {path:'orders',component:OrdersComponent},
      {path:'home',component:HomeComponent}
      ]
  },
  {path: 'admindashboard',component:AdmindashboardComponent,
    children:[
      {path:'viewproducts',component:ViewproductsComponent},
      {path:'updateproducts',component:ManageproductsComponent},
      {path:'vieworders',component:ViewordersComponent},
      {path:'addproduct',component:AddproductsComponent}
    
    ]

  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
