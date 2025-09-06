import { Component } from '@angular/core';
import { Userservice } from '../services/userservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  standalone: false,
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css'
})
export class NavBar {
  constructor( public userservice:Userservice,private router:Router){}
  logout(){
    this.userservice.logout();
    this.router.navigate(['/login']);
  }

}
