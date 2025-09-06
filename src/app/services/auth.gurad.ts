import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { Userservice } from "./userservice";

export const authgard:CanActivateFn = (route, state) => {
    const userservice = inject(Userservice);
    const router = inject(Router);
    if(userservice.Authnticate()){
        return true;
    }else{
        router.navigate(['/login']);
        return false;
    }
}