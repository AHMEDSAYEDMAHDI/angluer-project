import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Userservice } from '../services/userservice';
import { Route, Router } from '@angular/router';
// import { Userservice } from '../services/userservice';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginform:FormGroup;
  constructor(private fb:FormBuilder, private users:Userservice, private router:Router){
    this.loginform=this.fb.group({
      username:['',[Validators.required,Validators.minLength(3)]],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.minLength(3)]]
    });
  }
username:string='';
password:string='';
login(){
const loginuser= this.users.login(this.username,this.password);
if(loginuser){
  console.log("login successful");
  this.users.setloggeduser(loginuser)
  this.router.navigate(['/posts'])
}else{
  console.log("invalid user name or password")
}
}
}
