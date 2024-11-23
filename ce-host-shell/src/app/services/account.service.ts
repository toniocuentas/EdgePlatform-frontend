import { Injectable } from "@angular/core";

export interface LocalUserInterface {
  userId: string;
  fullName: string;
  contactNumber: string;
  email: string;
  username: string;
  password: string;
}

@Injectable({
  providedIn: "root",
})
export class AccountService {
  constructor() {}

  getUser() {
    const localUser = localStorage.getItem("userObj");
    if (localUser) {
      return JSON.parse(localUser) as LocalUserInterface;
    } else {
      const userObj: LocalUserInterface = {
        userId: "RANDOM_UNIQUE_NUMBER",
        fullName: "fullName",
        contactNumber: "023020202020202",
        email: "email@email.com",
        username: "username",
        password: "123@a123",
      };
      localStorage.setItem("userObj", JSON.stringify(userObj));
      return userObj;
    }
  }

  updatePassword(currentPassword: string, newPassword: string) {
    const user = this.getUser();
    if (currentPassword === user.password) {
      user.password = newPassword;
      this.updateProfile(user);
      return "Success";
    } else {
      return "Current password did not match";
    }
  }

  updateProfile(user: LocalUserInterface) {
    localStorage.setItem("userObj", JSON.stringify(user));
  }
}
