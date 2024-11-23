import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormControlOptions,
  FormGroup,
  Validators,
} from "@angular/forms";
import { AccountService, LocalUserInterface } from "@services/account.service";
import {
  LOWERCASE_VALIDATOR,
  NUMBER_VALIDATOR,
  SPECIAL_CHAR_VALIDATOR,
  UPPERCASE_VALIDATOR,
} from "app/libs/components/input/input.component";
import { MessageService } from "primeng/api";

@Component({
  selector: "app-setting",
  templateUrl: "./setting.component.html",
  styleUrl: "./setting.component.scss",
})
export class SettingComponent {
  private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private toastmessage = inject(MessageService);

  profile = this.fb.group({
    password: ["", [Validators.required, Validators.minLength(6)]],
    fullName: ["", [Validators.required, Validators.minLength(2)]],
    email: ["", [Validators.required, Validators.email]],
    contactNumber: ["", [Validators.required, Validators.minLength(10)]],
    username: ["", [Validators.required, Validators.minLength(3)]],
  });

  resetPasswordForm = this.fb.group(
    {
      currentPassword: ["", [Validators.required]],
      newPassword: [
        "",
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(SPECIAL_CHAR_VALIDATOR),
          Validators.pattern(UPPERCASE_VALIDATOR),
          Validators.pattern(LOWERCASE_VALIDATOR),
          Validators.pattern(NUMBER_VALIDATOR),
        ],
      ],
      confirmNewPassword: ["", [Validators.required, Validators.minLength(8)]],
    },
    { validators: this.passwordMatchValidator } as FormControlOptions
  );

  isUpdateassword: boolean = false;

  passwordMatchValidator(formGroup: FormGroup) {
    const password = formGroup.controls["newPassword"];
    const confirmPassword = formGroup.controls["confirmNewPassword"];

    if (password?.value === confirmPassword?.value) {
      confirmPassword.setErrors(null);
    } else {
      confirmPassword.setErrors({ passwordMismatch: true });
    }
  }

  saveChanges() {
    if (this.profile.valid) {
      const user: LocalUserInterface = {
        contactNumber: this.profile.value.contactNumber || "",
        email: this.accountService.getUser().email,
        fullName: this.profile.value.fullName || "",
        password: this.accountService.getUser().password,
        username: this.profile.value.username || "",
        userId: this.accountService.getUser().userId,
      };
      this.accountService.updateProfile(user);
      this.show("success", "Successfully Saved!", "Saved profile settings");
    }
  }

  updatePassword() {
    if (this.resetPasswordForm.valid) {
      const { currentPassword, newPassword } = this.resetPasswordForm.value;
      const r = this.accountService.updatePassword(
        currentPassword || "",
        newPassword || ""
      );
      if (r === "Success") {
        this.isUpdateassword = false;
        this.resetPasswordForm.controls.currentPassword.setErrors(null);
        this.show("success", "Success!", "Password has been updated");
        return;
      } else {
        this.resetPasswordForm.controls.currentPassword.setErrors({
          message: r,
        });
      }
    }
  }

  cancel() {
    this.profile.reset();
  }

  ngOnInit(): void {
    this.setStaticValues();
  }

  setStaticValues(): void {
    this.profile.patchValue(this.accountService.getUser());
  }
  show(severity: string, summary: string, detail: string) {
    this.toastmessage.add({
      severity,
      summary,
      detail,
    });
  }
}
