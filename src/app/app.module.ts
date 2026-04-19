import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './component/login/login.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { HomeComponent } from './component/home/home.component';
import { ProductsComponent } from './component/products/products.component';
import { CartComponent } from './component/cart/cart.component';
import { OrdersComponent } from './component/orders/orders.component';
import { WishlistComponent } from './component/wishlist/wishlist.component';
import { DetailsComponent } from './component/details/details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdmindashboardComponent } from './admin/admindashboard/admindashboard.component';
import { AddproductsComponent } from './admin/addproducts/addproducts.component';
import { ViewproductsComponent } from './admin/viewproducts/viewproducts.component';
import { ManageproductsComponent } from './admin/manageproducts/manageproducts.component';
import { ViewordersComponent } from './admin/vieworders/vieworders.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    HomeComponent,
    ProductsComponent,
    CartComponent,
    OrdersComponent,
    WishlistComponent,
    DetailsComponent,
    AdmindashboardComponent,
    AddproductsComponent,
    ViewproductsComponent,
    ManageproductsComponent,
    ViewordersComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
