import { Component } from '@angular/core';
import { CartserviceService } from '../../cartservice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  constructor(private cartservice:CartserviceService, private nav:Router){}

  username: any;
  ngOnInit() {
    if (localStorage.getItem("userloggedin")) {
      this.username = localStorage.getItem("userloggedin")
    } else {
      this.nav.navigateByUrl("/")
    }
  }



len:any;
ngDoCheck(){
  this.len=this.cartservice.getcartlength();
}
}
