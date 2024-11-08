import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loginUserData = new Subject<any>();
  loginUser$ = this.loginUserData.asObservable(); 
  constructor() { }


  loginUser(order: any) {
    this.loginUserData.next(order);
  }
  logOut(order:any){
    this.loginUserData.next(order);
  }
}
