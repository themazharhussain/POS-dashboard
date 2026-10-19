import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";

import { PromotionListBase } from "../promotion-list.base";

@Component({
  selector: "app-discount-offers",
  imports: [CommonModule, TranslateModule],
  templateUrl: "./discount-offers.component.html",
})
export class DiscountOffersComponent extends PromotionListBase {
  protected readonly editRoute = "/promotions/add-discount-offer";
}
