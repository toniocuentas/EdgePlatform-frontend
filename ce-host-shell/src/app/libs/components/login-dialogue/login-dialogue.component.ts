import { Component, Input, OnInit } from '@angular/core';
import { AppLabels } from '../../enums/AppLabels';

@Component({
  selector: 'app-login-dialogue',
  templateUrl: './login-dialogue.component.html',
  styleUrl: './login-dialogue.component.scss'
})
export class LoginDialogueComponent implements OnInit {
  _appLabels = AppLabels;
  @Input() isLoginFlow: boolean = true;
  @Input() isResetPasswordFlow: boolean = false;
  @Input() isForgotPasswordFlow: boolean = false;
  @Input() isOTPFlow: boolean = false;
  title: string = '';
  upperLabel: string = '';
  lowerLabel: string = '';
  actionLink: string = '';
  btnLabel:string = '';
  ngOnInit(): void {
    this.actionLink = this.isResetPasswordFlow ? AppLabels.setNewPassword : this.isForgotPasswordFlow ? AppLabels.forgotPassword : AppLabels.forgotPassword;
    this.title = this.isResetPasswordFlow ? AppLabels.setNewPassword : this.isForgotPasswordFlow ? AppLabels.forgotPassword : AppLabels.loginModalTitle;
    this.upperLabel = this.isResetPasswordFlow ? '' : this.isForgotPasswordFlow ? '' : AppLabels.welcome;
    this.lowerLabel = this.isResetPasswordFlow ? AppLabels.mustbe8Characters : this.isForgotPasswordFlow ? AppLabels.resetInstructionLabel : '';
    this.btnLabel = (this.isResetPasswordFlow || this.isForgotPasswordFlow) ? AppLabels.resetPassword : this.isOTPFlow ? AppLabels.continue : AppLabels.signin;
  }
  linkAction() {
    if (this.isLoginFlow) {
      this.isLoginFlow = false;
      this.isResetPasswordFlow = false;
      this.isOTPFlow = false;
      this.isForgotPasswordFlow = true;
      this.actionLink = AppLabels.backToLogin;
      this.title = AppLabels.forgotPassword;
      this.upperLabel = '';
      this.lowerLabel = AppLabels.resetInstructionLabel;
      this.btnLabel = AppLabels.resetPassword;
    }
    else {
      this.isForgotPasswordFlow = false;
      this.isResetPasswordFlow = false;
      this.isOTPFlow = false;
      this.isLoginFlow = true;
      this.actionLink = AppLabels.forgotPassword;
      this.title = AppLabels.loginModalTitle;
      this.upperLabel =  AppLabels.welcome;
      this.lowerLabel = '';
      this.btnLabel = AppLabels.signin;
    }
  }
  generateOTP(){
    this.isLoginFlow = false;
    this.isResetPasswordFlow = false;
    this.isForgotPasswordFlow = false;
    this.isOTPFlow = true;
    this.title = AppLabels.forgotReset;
    this.lowerLabel = AppLabels.otpSenttoMail;
    this.btnLabel = AppLabels.continue;
  }
  resendOTP(){}
  onAction(){
    if(this.isForgotPasswordFlow){
      this.generateOTP();
    }
    else if(this.isOTPFlow){
      this.isOTPFlow = false;
      this.isResetPasswordFlow = true;
    }
  }
  submitForm(){

  }
}
