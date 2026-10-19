import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";

export interface InvoiceLine {
  productName: string;
  quantity: number;
  price: number;
  discount: string;
  total: number;
}

@Component({
  selector: "app-invoice-modal",
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: "./invoice-modal.component.html",
})
export class InvoiceModalComponent {
  @Input() isOpen = false;
  @Input() invoiceItems: InvoiceLine[] = [];
  @Input() supplierName = "";
  @Input() invoiceNo = "";
  @Input() issuedOn = "";
  @Input() dueOn = "";
  @Input() total = 0;
  @Output() close = new EventEmitter<void>();

  constructor(
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  /** Download the invoice lines as a CSV file. */
  saveToDevice() {
    const esc = (v: unknown) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [
      ["Product", "Qty", "Price", "Discount", "Total"],
      ...this.invoiceItems.map((i) => [i.productName, i.quantity, i.price, i.discount, i.total.toFixed(2)]),
      ["", "", "", "Total", this.total.toFixed(2)],
    ];
    const blob = new Blob([rows.map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${this.invoiceNo || "draft"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.toasty.success(this.translate.instant("PURCHASING.INVOICE_DOWNLOADED"));
  }

  print() {
    window.print();
  }

  handleClose() {
    this.close.emit();
  }
}
