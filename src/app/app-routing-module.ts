import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { Posts } from './posts/posts';
import { Footer } from './footer/footer';
import { authgard } from './services/auth.gurad';

const routes: Routes = [
  {
    path: 'login',component:Login
  },
  {
    path:'posts',component:Posts,canActivate:[authgard]
  },
  {
    path:'',component:Login
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
