import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';


const BACKEND_API_URL = `https://adacity-api.azurewebsites.net/api`

export interface UserObject {
  unique_name: string
  UserId: string
  role: string
  nbf: number
  exp: number
  iat: number
  iss: string
  aud: string
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isComingSoon = new Subject<any>();
  isComingSoon$ = this.isComingSoon.asObservable(); 

  token = signal('')
  userObj = signal<UserObject|undefined>(undefined)
  isLoggedIn = computed(() => this.userObj() !== undefined)
  
  private http = inject(HttpClient);

  constructor() {
    this.autoLogin()
  }

  login(username: string, password: string) {
    return this.http.post<{token: string}>(`${BACKEND_API_URL}/Auth/login`, {username, password})
  }
  
  autoLogin() {
    const token = localStorage.getItem('token') ?? ''
    if (token === '') {
      this.logOut()
      return
    }

    this.loginWithToken(token)
  }

  loginWithToken(token: string) {
    this.token.set(token);
    const payload = atob(token.split('.')[1])
    this.userObj.set(JSON.parse(payload) as UserObject)

    localStorage.setItem('token', token)
    localStorage.setItem('userObj', payload)
  }

  logOut(){
    this.token.set('')
    this.userObj.set(undefined)

    localStorage.removeItem('token');
    localStorage.removeItem('userObj');
  }

  openComingSoon(type:boolean){
    this.isComingSoon.next(type);
  }
}
