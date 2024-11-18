import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loginUserData = new Subject<any>();
  loginUser$ = this.loginUserData.asObservable(); 
  private isComingSoon = new Subject<any>();
  isComingSoon$ = this.isComingSoon.asObservable(); 
  constructor() { }


  loginUser(order: any) {
    this.loginUserData.next(order);
  }
  logOut(order:any){
    this.loginUserData.next(order);
  }
  openComingSoon(type:boolean){
    this.isComingSoon.next(type);
  }
}
