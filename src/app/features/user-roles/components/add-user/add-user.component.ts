import { Component } from "@angular/core";
import { countries } from "../../../../utils/country-codes";
import { CommonModule, Location } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-add-user",
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: "./add-user.component.html",
})
export class AddUserComponent {
  public countries: any[] = countries;
  public selectedDialCode = "+92";
  public phoneNumber = "";
  public readonly states = ["Riyadh", "Makkah", "Madinah", "Eastern Province", "Asir", "Tabuk", "Punjab", "Sindh"];

  public user = {
    firstName: "",
    surname: "",
    email: "",
    booked: false,
    loginId: "",
    password: "",
    address: "",
    city: "",
    address2: "",
    state: "",
    zip: "",
    authCard: "",
    pin: "",
    drawer: "",
    biometrics: "",
  };

  constructor(
    private location: Location,
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  submit() {
    const u = this.user;
    const required = [u.firstName, u.surname, u.email, u.password, u.authCard, u.pin];
    if (required.some((v) => !v.trim())) {
      this.toasty.error(this.translate.instant("COMMON.FILL_REQUIRED"));
      return;
    }
    this.toasty.success(this.translate.instant("USER_ROLES.USER_CREATED", { name: `${u.firstName} ${u.surname}` }));
    this.router.navigate(["/users"]);
  }

  goBack() {
    this.location.back();
  }
}
