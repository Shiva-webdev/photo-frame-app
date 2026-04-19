import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username: any;
  password: any;
  reqpwd: any;
  constructor(private bs: Router) { }
  checklogin() {
     this.reqpwd = this.username.slice(0,3) + "123";
    if(this.username=="admin" &&this.password=="1234"){
      localStorage.setItem('adminloggedin',this.username)
      this.bs.navigateByUrl("/admindashboard/viewproducts")
      alert('login success')
    } else if (this.password == this.reqpwd) {
      alert("login success")
      localStorage.setItem('userloggedin',this.username);
      this.bs.navigateByUrl('/dashboard/home')

    } else{
      alert("login failed")
    }
  }
  cancel() {
    this.username = '';
    this.password = '';
  }
  
    

}
