import { Component } from "@angular/core";
import { CommonModule, Location } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { countries } from "../../../../utils/country-codes";
import { ToastyService } from "../../../../core/services/toasty.service";

interface SupplierDiscount {
  itemCode: string;
  minItems: number | null;
  percent: number | null;
}

@Component({
  selector: "app-add-supplier",
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: "./add-supplier.component.html",
})
export class AddSupplierComponent {
  public countries: any[] = countries;
  public selectedDialCode = "+966";
  public phoneNumber = "";
  public readonly states = ["Riyadh", "Makkah", "Madinah", "Eastern Province", "Asir", "Tabuk", "Qassim", "Hail"];

  public supplier = {
    firstName: "",
    surname: "",
    email: "",
    loginId: "",
    password: "",
    address: "",
    city: "",
    address2: "",
    state: "",
    zip: "",
  };

  public discountDraft: SupplierDiscount = { itemCode: "", minItems: null, percent: null };
  public discounts: SupplierDiscount[] = [];

  constructor(
    private location: Location,
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  goBack() {
    this.location.back();
  }

  addDiscount() {
    const d = this.discountDraft;
    if (!d.itemCode || !d.minItems || d.percent == null || d.percent < 0 || d.percent > 100) {
      this.toasty.warning(this.translate.instant("COMMON.FILL_REQUIRED"));
      return;
    }
    this.discounts = [...this.discounts, { ...d }];
    this.discountDraft = { itemCode: "", minItems: null, percent: null };
  }

  removeDiscount(i: number) {
    this.discounts = this.discounts.filter((_, idx) => idx !== i);
  }

  save() {
    const { firstName, surname, email, password } = this.supplier;
    if (!firstName || !surname || !email || !password) {
      this.toasty.warning(this.translate.instant("COMMON.FILL_REQUIRED"));
      return;
    }
    this.toasty.success(this.translate.instant("SUPPLIERS.SUPPLIER_SAVED", { name: `${firstName} ${surname}` }));
    this.router.navigate(["/suppliers"]);
  }
}
