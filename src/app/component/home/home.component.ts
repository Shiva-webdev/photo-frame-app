import { Component } from '@angular/core';
declare var bootstrap: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  // 🔹 Product List
  frames = [
    {
      name: 'Wooden Frame',
      price: 499,
      image: 'https://m.media-amazon.com/images/I/71NbCNZ37LL._AC_UF894,1000_QL80_.jpg'
    },
    {
      name: 'Collage Frame',
      price: 799,
      image: 'https://m.media-amazon.com/images/I/61ANOudHJJL._AC_UF894,1000_QL80_.jpg'
    },
    {
      name: 'Modern Frame',
      price: 999,
      image: 'https://m.media-amazon.com/images/I/714A501FQ+L._AC_.jpg'
    },
    {
      name: 'Premium Frame',
      price: 1299,
      image: 'https://cpimg.tistatic.com/09629998/b/5/Premium-Segment-Photo-Frame.jpg'
    }
  ];

  // 🔹 Selected Product
  selectedProduct: any;

  // 🔹 Order Form
  order = {
    name: '',
    phone: '',
    email: '',
    address: ''
  };

  // 🔹 Open Modal
  openModal(product: any) {
    this.selectedProduct = product;

    const modal = new bootstrap.Modal(
      document.getElementById('orderModal')
    );
    modal.show();
  }

  // 🔹 Place Order
  placeOrder() {
    console.log("Order:", {
      product: this.selectedProduct,
      user: this.order
    });

    alert("✅ Order Placed Successfully!");

    // Reset form
    this.order = {
      name: '',
      phone: '',
      email: '',
      address: ''
    };
  }
}