import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { AuthService } from "../../../../core/services/auth.service";
import { ToastyService } from "../../../../core/services/toasty.service";

@Component({
  selector: "app-auth",
  templateUrl: "./sign-in.html",
  standalone: true,
  imports: [FormsModule, CommonModule, TranslateModule],
})
export class SignInComponent {
  public email = "";
  public password = "";
  public errorMsg = "";
  public showPassword = false;
  public readonly demo = AuthService.DEMO;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  useDemo() {
    this.email = this.demo.email;
    this.password = this.demo.password;
    this.errorMsg = "";
  }

  onLogin() {
    if (!this.email.trim() || !this.password) {
      this.errorMsg = this.translate.instant("SIGNIN.REQUIRED");
      return;
    }
    if (this.authService.login(this.email.trim(), this.password)) {
      this.errorMsg = "";
      this.router.navigate(["/dashboard"]);
      this.toasty.success(this.translate.instant("SIGNIN.SUCCESS"));
    } else {
      this.errorMsg = this.translate.instant("SIGNIN.INVALID");
    }
  }
}
