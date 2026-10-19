import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";

import { PromotionListBase } from "../promotion-list.base";

@Component({
  selector: "app-membership",
  imports: [CommonModule,TranslateModule],
  templateUrl: "./membership.component.html",
})
export class MembershipComponent extends PromotionListBase {
  protected readonly editRoute = "/promotions/add-membership-offer";
}
