import { CommonModule, Location } from "@angular/common";
import { Component } from "@angular/core";
import { AccordionComponent } from "../../../../shared/accordion/accordion.component";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { FormsModule } from "@angular/forms";
import { ToastyService } from "../../../../core/services/toasty.service";
import { Router } from "@angular/router";
import { AddModalComponent } from "../add-modal/add-modal.component";
import { CheckIconComponent } from "../../../../shared/icons/check.component";

@Component({
  selector: "app-add-promotion",
  imports: [
    AccordionComponent,
    CommonModule,
    TranslateModule,
    AddModalComponent,
    CheckIconComponent,
    FormsModule,
  ],
  templateUrl: "./add-promotion.component.html",
})
export class AddPromotionComponent {
  public showModal: boolean = false;
  public selectedProduct: any = null;
public categories = [
  {
    name: "All Items",
    enabled: true,
    open: true,
  },
  {
    name: "Frozen Items",
    itemList: [
      "Frozen Peas",
      "Frozen Corn",
      "Frozen Chicken Nuggets",
      "Ice Cream",
      "Frozen French Fries",
    ],
    enabled: true,
    open: false,
  },
  {
    name: "Daily Products",
    itemList: [
      "Milk",
      "Butter",
      "Eggs",
      "Bread",
      "Yogurt",
      "Cheese",
    ],
    enabled: true,
    open: false,
  },
];


  public products = [
    { name: "Pepsi 1litre", price: 500 },
    { name: "7Up 1litre", price: 480 },
    { name: "Coca Cola 1litre", price: 520 },
    { name: "Mirinda 1litre", price: 470 },
    { name: "Aquafina 1.5litre", price: 150 },
  ];
  public search = "";
  public selectedItems: { name: string; price: number; discount: string }[] = [
    { name: "Pepsi 1litre", price: 500, discount: "" },
  ];
  public readonly settingColors = ["teal", "red", "orange", "emerald", "purple", "red-crimson"];

  constructor(
    private location: Location,
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  get filteredProducts() {
    const q = this.search.trim().toLowerCase();
    return q ? this.products.filter((p) => p.name.toLowerCase().includes(q)) : this.products;
  }

  addProduct(product: any) {
    this.selectedProduct = product;
    this.showModal = true;
  }

  handlePromotionSubmit(event: { product: any; discount: string }) {
    const { product, discount } = event;
    const existing = this.selectedItems.find((i) => i.name === product.name);
    if (existing) existing.discount = discount;
    else this.selectedItems.push({ name: product.name, price: product.price, discount });
    this.showModal = false;
    this.toasty.success(this.translate.instant("PROMOTIONS.ITEM_ADDED", { name: product.name }));
  }

  removeItem(item: { name: string }) {
    this.selectedItems = this.selectedItems.filter((i) => i !== item);
    this.toasty.info(this.translate.instant("PROMOTIONS.ITEM_REMOVED", { name: item.name }));
  }

  goBack() {
    this.location.back();
  }

  submit(draft: boolean) {
    if (!draft && this.selectedItems.length === 0) {
      this.toasty.error(this.translate.instant("PROMOTIONS.ADD_ONE_ITEM"));
      return;
    }
    this.toasty.success(this.translate.instant(draft ? "PROMOTIONS.DRAFT_SAVED" : "PROMOTIONS.CREATED"));
    this.router.navigate(["/promotions"]);
  }
}
