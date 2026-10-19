import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";
import { ItemsgridComponent } from "../itemsgrid/itemsgrid.component";
import { ItemslistComponent } from "../itemslist/itemslist.component";
import { BillsComponent } from "../bills/bills.component";

@Component({
  selector: "app-inventory-home",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ItemsgridComponent,
    ItemslistComponent,
    BillsComponent,
  ],
  templateUrl: "./inventory-home.component.html",
})
export class InventoryHomeComponent {
  constructor(
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  public activeTab: "items" | "bills" = "items";
  public activeItemTab: "grid" | "list" = "grid";

  setActiveTab(tab: "items" | "bills") {
    this.activeTab = tab;
  }

  setActiveItemTab(tab: "grid" | "list") {
    this.activeItemTab = tab;
  }

  /** No backend: confirm the chosen file and clear the input so it can be picked again. */
  onImport(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    this.toasty.success(this.translate.instant("COMMON.FILE_IMPORTED", { name: file.name }));
    input.value = "";
  }

  addProduct() {
    this.router.navigate(["/inventory/add-product"]);
  }
}
