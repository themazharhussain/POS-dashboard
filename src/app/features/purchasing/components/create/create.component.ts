import { CommonModule, Location } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";
import {
  AddProductModal,
  CatalogProduct,
} from "../add-product-modal/add-product-modal.component";
import {
  InvoiceLine,
  InvoiceModalComponent,
} from "../invoice-modal/invoice-modal.component";

export interface OrderLine {
  id: string;
  name: string;
  quantity: number;
  uom: string;
  price: number;
  stockInHand: number;
  discountPercent: number;
  warehouse: string;
  vatPercent: number;
}

interface OrderHeader {
  supplier: string;
  reference: string;
  invoiceNo: string;
  postingDate: string;
  deliveryDate: string;
  dueDate: string;
  buyer: string;
  remarks: string;
  freight: number;
  supplierDiscountPercent: number;
}

const DRAFT_KEY = "pos-purchase-draft";

const today = () => new Date().toISOString().slice(0, 10);

@Component({
  selector: "app-create",
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    AddProductModal,
    InvoiceModalComponent,
  ],
  templateUrl: "./create.component.html",
})
export class CreateComponent {
  readonly suppliers = [
    { id: "SUP-001", name: "Al Noor Trading" },
    { id: "SUP-002", name: "Gulf Foods Co." },
    { id: "SUP-003", name: "Riyadh Wholesale" },
  ];
  readonly warehouses = ["Main Warehouse", "Riyadh North", "Jeddah Port"];
  readonly buyers = ["Ahmed Khan", "Sara Ali", "Omar Farooq"];

  header: OrderHeader = this.emptyHeader();

  products: OrderLine[] = [
    this.line({ id: "02325698", name: "Knorr Noodles", quantity: 50, price: 10, stockInHand: 5, discountPercent: 5 }),
    this.line({ id: "02325699", name: "Maggi Noodles", quantity: 30, price: 10, stockInHand: 3, discountPercent: 10 }),
  ];

  isAddProductModalOpen = false;
  isInvoiceModalOpen = false;

  constructor(
    private location: Location,
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      try {
        const draft = JSON.parse(saved);
        this.header = { ...this.header, ...draft.header };
        this.products = draft.products ?? this.products;
      } catch {
        localStorage.removeItem(DRAFT_KEY);
      }
    }
  }

  private emptyHeader(): OrderHeader {
    return {
      supplier: "",
      reference: "",
      invoiceNo: "",
      postingDate: today(),
      deliveryDate: "",
      dueDate: "",
      buyer: "",
      remarks: "",
      freight: 0,
      supplierDiscountPercent: 0,
    };
  }

  private line(p: Partial<OrderLine> & { id: string; name: string }): OrderLine {
    return {
      quantity: 1,
      uom: "Pcs",
      price: 0,
      stockInHand: 0,
      discountPercent: 0,
      warehouse: this.warehouses[0],
      vatPercent: 15,
      ...p,
    };
  }

  // ---- per-line maths ----
  gross(l: OrderLine) {
    return (Number(l.quantity) || 0) * (Number(l.price) || 0);
  }
  discountAmount(l: OrderLine) {
    return (this.gross(l) * (Number(l.discountPercent) || 0)) / 100;
  }
  lineTotal(l: OrderLine) {
    return this.gross(l) - this.discountAmount(l);
  }
  lineTax(l: OrderLine) {
    return (this.lineTotal(l) * (Number(l.vatPercent) || 0)) / 100;
  }
  lineTotalWithTax(l: OrderLine) {
    return this.lineTotal(l) + this.lineTax(l);
  }

  // ---- order totals ----
  private sum(fn: (l: OrderLine) => number) {
    return this.products.reduce((acc, l) => acc + fn(l), 0);
  }
  get grossBeforeDiscount() {
    return this.sum((l) => this.gross(l));
  }
  get totalDiscount() {
    return this.sum((l) => this.discountAmount(l));
  }
  get discountPercent() {
    return this.grossBeforeDiscount
      ? (this.totalDiscount / this.grossBeforeDiscount) * 100
      : 0;
  }
  get totalWithoutTax() {
    return this.sum((l) => this.lineTotal(l));
  }
  get totalTax() {
    return this.sum((l) => this.lineTax(l));
  }
  get totalWithTax() {
    return this.totalWithoutTax + this.totalTax;
  }
  get grossTotal() {
    return this.totalWithTax + (Number(this.header.freight) || 0);
  }
  get supplierDiscount() {
    return (this.grossTotal * (Number(this.header.supplierDiscountPercent) || 0)) / 100;
  }
  get payable() {
    return this.grossTotal - this.supplierDiscount;
  }
  get supplierName() {
    return this.suppliers.find((s) => s.id === this.header.supplier)?.name ?? "";
  }
  get invoiceLines(): InvoiceLine[] {
    return this.products.map((l) => ({
      productName: l.name,
      quantity: l.quantity,
      price: l.price,
      discount: `${l.discountPercent}%`,
      total: this.lineTotalWithTax(l),
    }));
  }
  get addedIds() {
    return this.products.map((p) => p.id);
  }

  goBack() {
    this.location.back();
  }

  openProductModal() {
    this.isAddProductModalOpen = true;
  }
  closeProductModal() {
    this.isAddProductModalOpen = false;
  }

  handleProductsSelected(selected: CatalogProduct[]) {
    const existing = new Set(this.addedIds);
    const fresh = selected.filter((p) => !existing.has(p.id));
    this.products = [
      ...this.products,
      ...fresh.map((p) =>
        this.line({ id: p.id, name: p.name, price: p.price, uom: p.uom, stockInHand: p.stock }),
      ),
    ];
    this.closeProductModal();
    if (fresh.length) {
      this.toasty.success(this.translate.instant("PURCHASING.PRODUCTS_ADDED", { count: fresh.length }));
    }
  }

  removeLine(l: OrderLine) {
    this.products = this.products.filter((p) => p !== l);
  }

  openInvoiceModal() {
    if (!this.validate()) return;
    this.isInvoiceModalOpen = true;
  }
  closeInvoiceModal() {
    this.isInvoiceModalOpen = false;
  }

  /** Fill the form from the last saved order (or a sample one). */
  copyFrom() {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      const draft = JSON.parse(saved);
      this.header = { ...this.header, ...draft.header, postingDate: today() };
      this.products = draft.products;
    } else {
      this.header = { ...this.header, supplier: this.suppliers[1].id, buyer: this.buyers[0] };
    }
    this.toasty.info(this.translate.instant("PURCHASING.COPIED_FROM"));
  }

  /** Copy the order as plain text so it can be pasted into an email or chat. */
  async copyTo() {
    const rows = this.products
      .map((l) => `${l.id}\t${l.name}\t${l.quantity} ${l.uom}\t${this.lineTotalWithTax(l).toFixed(2)}`)
      .join("\n");
    const text = `${this.supplierName || "-"} / ${this.header.reference || "-"}\n${rows}\nTotal: ${this.payable.toFixed(2)}`;
    try {
      await navigator.clipboard.writeText(text);
      this.toasty.success(this.translate.instant("PURCHASING.COPIED_TO"));
    } catch {
      this.toasty.error(this.translate.instant("PURCHASING.COPY_FAILED"));
    }
  }

  saveOrder() {
    if (!this.validate()) return;
    localStorage.removeItem(DRAFT_KEY);
    this.toasty.success(this.translate.instant("PURCHASING.ORDER_SAVED", { ref: this.header.reference || this.header.invoiceNo || this.supplierName }));
    this.router.navigate(["/purchasing"]);
  }

  draftOrder() {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ header: this.header, products: this.products }));
    this.toasty.info(this.translate.instant("PURCHASING.DRAFT_SAVED"));
  }

  private validate() {
    if (!this.header.supplier) {
      this.toasty.warning(this.translate.instant("PURCHASING.SUPPLIER_REQUIRED"));
      return false;
    }
    if (!this.products.length) {
      this.toasty.warning(this.translate.instant("PURCHASING.PRODUCTS_REQUIRED"));
      return false;
    }
    return true;
  }
}
