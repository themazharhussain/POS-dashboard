import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";

import { PromotionListBase } from "../promotion-list.base";

@Component({
  selector: "app-coupon-types",
  imports: [CommonModule,TranslateModule],
  templateUrl: "./coupon-types.component.html",
})
export class CouponTypesComponent extends PromotionListBase {
  protected readonly editRoute = "/promotions/add-coupon-type";
}
