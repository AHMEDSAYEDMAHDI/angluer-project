import { Component, Input, OnInit } from '@angular/core';
import { Iuser } from '../models/user.model';
import { Data } from '@angular/router';
import { Userservice } from '../services/userservice';

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User implements OnInit {
constructor(private mayda:Userservice){}

  @Input() userid !:number
  @Input()date_create !:Date;
  user !:Iuser
   ngOnInit(){
    this.user =this.mayda.getuserbyid(this.userid)!;
  }

}
