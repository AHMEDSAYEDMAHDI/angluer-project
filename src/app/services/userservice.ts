import { Injectable } from '@angular/core';
import { Iuser } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class Userservice {
  private  users: Iuser[] = [
    {
      id: 1,
      name: "ahmed mahdi",
      imgurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJqQNJt7Lz7TkAx-GvujbqXgpy0yrB0hhlGg&s",
      password: "123"
    },
    {
      id: 2,
      name: "abdulrahman  mahdi",
      imgurl: "https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg",
      password: "356"
    }
  ]
  getallusers(){
    // return this.users
    return [...this.users]
  }
getuserbyid(id:number):Iuser|undefined{
  return this.users.find(u=>u.id===id);
}
adduser(user:Iuser){
  this.users.push(user);
}
 login(name:string,password:string):Iuser|undefined{
      return  this.users.find(u=>u.name===name&&u.password===password);
    }
loggeduser:Iuser|null=null;
setloggeduser(user:Iuser){
  this.loggeduser=user
  localStorage.setItem('user',JSON.stringify(user));
}
getuserlogged(){
  return this.loggeduser||JSON.parse(localStorage.getItem('user')!);
}
logout(){
  this.loggeduser=null;
  localStorage.removeItem('user');
}

  Authnticate(): boolean{
    return this.getuserlogged() !== null;
  }
}
