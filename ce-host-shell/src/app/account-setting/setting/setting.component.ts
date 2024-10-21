import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.component.html',
  styleUrl: './setting.component.scss'
})
export class SettingComponent {
  profile: FormGroup;
  resetPassword:FormGroup
  isUpdateassword:boolean = false

  constructor(private fb: FormBuilder) {
    this.profile = this.fb.group({
      password: ['', Validators.required],
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contactPhone: ['', Validators.required],
      userName: ['', Validators.required],
    });
    this.resetPassword = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', Validators.required],
      confirmNewPassword: ['', [Validators.required]],
    });
  }



  saveChanges() {
    if (this.profile.valid) {
      console.log(this.profile.value);
    }
  }

   updatePassword(){
    if (this.resetPassword.valid) {
      console.log(this.resetPassword.value);
    }
   }
  cancel() {
    this.profile.reset();
  }
  ngOnInit(): void {
    this.setStaticValues();
  }

  setStaticValues(): void {
    const staticProfile = {
      password: 'password123',
      fullName: 'M.A. Bell',
      email: 'johndoe@example.com',
      contactPhone: '0441234567890',
      userName: 'john_doe',
    };

    this.profile.patchValue(staticProfile);
  }
}