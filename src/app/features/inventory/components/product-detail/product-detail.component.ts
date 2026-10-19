import { CommonModule, Location } from "@angular/common";
import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { CheckIconComponent } from "../../../../shared/icons/check.component";
import { ToastyService } from "../../../../core/services/toasty.service";
import { PRODUCTS, Product } from "../../data/products";

@Component({
  selector: "app-product-detail",
  imports: [CommonModule, TranslateModule, CheckIconComponent],
  templateUrl: "./product-detail.component.html",
})
export class ProductDetailComponent {
  public tabs: string[] = [
    "INVENTORY.ITEM_DETAILS",
    "INVENTORY.DIMENSIONS",
    "INVENTORY.INVENTORY_DETAILS",
    "INVENTORY.TAX_INFO",
    "INVENTORY.WHOLESALE_UOM",
    "INVENTORY.PRICING",
  ];

  public activeTab: string = this.tabs[0];
  /** Looked up from the URL, so the page survives a refresh or a shared link. */
  public product: Product | undefined;

  constructor(
    route: ActivatedRoute,
    private location: Location,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {
    const id = Number(route.snapshot.paramMap.get("id"));
    this.product = PRODUCTS.find((p) => p.id === id);
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  submit() {
    this.toasty.success(this.translate.instant("INVENTORY.PRODUCT_SAVED", { name: this.product?.name }));
    this.location.back();
  }

  goBack() {
    this.location.back();
  }
}
