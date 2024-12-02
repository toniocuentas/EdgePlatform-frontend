import { Injectable, signal } from '@angular/core';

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
  token = signal('')
  userObj = signal<UserObject|undefined>(undefined)

  autoLogin() {
    const token = localStorage.getItem('token') ?? ''
    if (token === '') {
      return
    }

    this.loginWithToken(token)
  }

  loginWithToken(token: string) {
    this.token.set(token);
    const payload = atob(token.split('.')[1])
    this.userObj.set(JSON.parse(payload) as UserObject)
  }

  logOut(){
    this.token.set('')
    this.userObj.set(undefined)

    localStorage.removeItem('token');
    localStorage.removeItem('userObj');
  }
}
