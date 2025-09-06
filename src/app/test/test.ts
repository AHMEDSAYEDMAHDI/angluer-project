import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-test',
  standalone: false,
  templateUrl: './test.html',
  styleUrl: './test.css'
})
export class Test {
  
message:string="hello form message Group 16"

getnum(x:number,y:number):number{
  return x +y;
}
imgurl:string="http/posts/img/..."

collumoftable:number=5
isactive:boolean=false
iserror:boolean=false
username:string="computer"
hello(){
  console.log("hello from binding");
}

ishere:boolean=false

users=["ali","eman","mostsfa"]

// result:string='loading';
ishide:boolean=true

parentusername:string="nti"
childid!:number;
result(id:number){
  this.childid==id
}


}
