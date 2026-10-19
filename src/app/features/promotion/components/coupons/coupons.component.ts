import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";

import { PromotionListBase } from "../promotion-list.base";

@Component({
  selector: "app-coupons",
  imports: [CommonModule,TranslateModule],
  templateUrl: "./coupons.component.html",
})
export class CouponsComponent extends PromotionListBase {
  protected readonly editRoute = "/promotions/add-coupon";
}
