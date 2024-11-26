import { Component, Input, OnInit } from "@angular/core";
import { AppLabels } from "../../enums/AppLabels";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import { AuthService } from "@services/auth.service";
import { LoaderService } from "@services/loader.service";

@Component({
  selector: "app-login-dialogue",
  templateUrl: "./login-dialogue.component.html",
  styleUrl: "./login-dialogue.component.scss",
})
export class LoginDialogueComponent implements OnInit {
  _appLabels = AppLabels;
  loginForm!: FormGroup;
  @Input() isLoginFlow: boolean = true;
  @Input() isResetPasswordFlow: boolean = false;
  @Input() isForgotPasswordFlow: boolean = false;
  @Input() isOTPFlow: boolean = false;
  isSuccessFlow: boolean = false;
  title: string = "";
  upperLabel: string = "";
  lowerLabel: string = "";
  actionLink: string = "";
  btnLabel: string = "";
  loginObject = {
    userName: "user@ce.com",
    password: "user@123",
  };

  constructor(
    private _router: Router,
    private fb: FormBuilder,
    private messageService: MessageService,
    private httpAuth: AuthService,
    private loader: LoaderService
  ) {}
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      userName: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(8)]],
    });
    this.actionLink = this.isResetPasswordFlow
      ? AppLabels.login.setNewPassword
      : this.isForgotPasswordFlow
      ? AppLabels.login.forgotPassword
      : AppLabels.login.forgotPassword;
    this.title = this.isResetPasswordFlow
      ? AppLabels.login.setNewPassword
      : this.isForgotPasswordFlow
      ? AppLabels.login.forgotPassword
      : AppLabels.login.loginModalTitle;
    this.upperLabel = this.isResetPasswordFlow
      ? ""
      : this.isForgotPasswordFlow
      ? ""
      : AppLabels.login.welcome;
    this.lowerLabel = this.isResetPasswordFlow
      ? AppLabels.login.mustbe8Characters
      : this.isForgotPasswordFlow
      ? AppLabels.login.resetInstructionLabel
      : "";
    this.btnLabel =
      this.isResetPasswordFlow || this.isForgotPasswordFlow
        ? AppLabels.login.resetPassword
        : this.isOTPFlow
        ? AppLabels.login.continue
        : AppLabels.login.signin;
  }
  linkAction() {
    if (this.isLoginFlow) {
      this.isLoginFlow = false;
      this.isResetPasswordFlow = false;
      this.isOTPFlow = false;
      this.isForgotPasswordFlow = true;
      this.actionLink = AppLabels.login.backToLogin;
      this.title = AppLabels.login.forgotPassword;
      this.upperLabel = "";
      this.lowerLabel = AppLabels.login.resetInstructionLabel;
      this.btnLabel = AppLabels.login.resetPassword;
    } else {
      this.isForgotPasswordFlow = false;
      this.isResetPasswordFlow = false;
      this.isOTPFlow = false;
      this.isLoginFlow = true;
      this.actionLink = AppLabels.login.forgotPassword;
      this.title = AppLabels.login.loginModalTitle;
      this.upperLabel = AppLabels.login.welcome;
      this.lowerLabel = "";
      this.btnLabel = AppLabels.login.signin;
    }
  }
  generateOTP() {
    this.isLoginFlow = false;
    this.isResetPasswordFlow = false;
    this.isForgotPasswordFlow = false;
    this.isOTPFlow = true;
    this.title = AppLabels.login.forgotReset;
    this.lowerLabel = AppLabels.login.otpSenttoMail;
    this.btnLabel = AppLabels.login.continue;
  }
  resendOTP() {}
  onAction() {
    if (this.isForgotPasswordFlow) {
      this.generateOTP();
    } else if (this.isOTPFlow) {
      this.isOTPFlow = false;
      this.isResetPasswordFlow = true;
      this.title = AppLabels.login.setNewPassword;
      this.lowerLabel = AppLabels.login.mustbe8Characters;
      this.btnLabel = AppLabels.login.resetPassword;
    } else if (this.isResetPasswordFlow) {
      this.isResetPasswordFlow = false;
      this.isSuccessFlow = true;
      this.title = AppLabels.login.allDone;
      this.lowerLabel = AppLabels.login.passwordResetSuccess;
      this.btnLabel = AppLabels.login.signin;
    } else {
      if (this.loginForm.valid) {
        const formValues = this.loginForm.value;
        this.loader.start();
        console.log("safdasdf");
        setTimeout(() => {
          if (
            formValues.userName === this.loginObject.userName &&
            formValues.password === this.loginObject.password
          ) {
            const response = {
              loginStatus: true,
              name: "M.A. Bell",
              token: this.generateToken(),
            };
            localStorage.setItem("userlogin", JSON.stringify(response));
            this.messageService.add({
              severity: "success",
              summary: "Login Successful",
              detail: "You have successfully logged in.",
            });
            this.httpAuth.loginUser(true);
          } else {
            this.messageService.add({
              severity: "error",
              summary: "Error",
              detail: "Incorrect username or password.",
            });
          }
          this.loader.stop();
        }, 1500);
      } else {
        this.loginForm.markAllAsTouched();
      }
    }
  }
  generateToken() {
    return (
      Math.random().toString(36).substring(2) +
      new Date().getTime().toString(36)
    );
  }
}
