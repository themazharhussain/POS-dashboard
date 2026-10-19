import { CommonModule, Location } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ItemDetailComponent } from "./components/item-detail/item-detail.component";
import { DimensionComponent } from "./components/dimension/dimension.component";
import { InventoryDetailComponent } from "./components/inventory-detail/inventory-detail.component";
import { TaxInfoComponent } from "./components/tax-info/tax-info.component";
import { WholesaleComponent } from "./components/wholesale/wholesale.component";
import { PriceComponent } from "./components/price/price.component";
import { ToastyService } from "../../../../core/services/toasty.service";

@Component({
  selector: "app-add-product",
  imports: [
    FormsModule,
    CommonModule,
    TranslateModule,
    ItemDetailComponent,
    DimensionComponent,
    InventoryDetailComponent,
    TaxInfoComponent,
    WholesaleComponent,
    PriceComponent,
  ],
  templateUrl: "./add-product.component.html",
})
export class AddProductComponent {
  public readonly steps = [
    "INVENTORY.ITEM_DETAILS",
    "INVENTORY.DIMENSIONS",
    "INVENTORY.INVENTORY_DETAILS",
    "INVENTORY.TAX_INFO",
    "INVENTORY.WHOLESALE_UOM",
    "INVENTORY.PRICES",
  ];
  public step = 0;

  constructor(
    private location: Location,
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  get isLast() {
    return this.step === this.steps.length - 1;
  }

  setStep(i: number) {
    this.step = i;
  }

  previous() {
    if (this.step > 0) this.step--;
  }

  next() {
    if (!this.isLast) this.step++;
  }

  save() {
    this.toasty.success(this.translate.instant("INVENTORY.PRODUCT_ADDED"));
    this.router.navigate(["/inventory"]);
  }

  goBack() {
    this.location.back();
  }
}
