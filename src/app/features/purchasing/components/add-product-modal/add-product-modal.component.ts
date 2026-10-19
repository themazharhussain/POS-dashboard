import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";

export interface CatalogProduct {
  id: string;
  name: string;
  price: number;
  uom: string;
  stock: number;
}

@Component({
  selector: "app-add-product-modal",
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: "./add-product-modal.component.html",
})
export class AddProductModal implements OnChanges {
  @Input() isOpen = false;
  /** Ids already on the order: shown as added and not offered twice. */
  @Input() addedIds: string[] = [];
  @Output() close = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<CatalogProduct[]>();

  readonly catalog: CatalogProduct[] = [
    { id: "02325698", name: "Knorr Noodles", price: 10, uom: "Pcs", stock: 5 },
    { id: "02325699", name: "Maggi Noodles", price: 10, uom: "Pcs", stock: 3 },
    { id: "0234", name: "Lipton Tea 100 bags", price: 18, uom: "Box", stock: 40 },
    { id: "0567", name: "Lays Chips", price: 3, uom: "Pcs", stock: 120 },
    { id: "0789", name: "Pepsi Can", price: 2.5, uom: "Pcs", stock: 300 },
    { id: "0812", name: "Almarai Milk 1L", price: 6, uom: "Pcs", stock: 64 },
    { id: "0933", name: "Basmati Rice 5kg", price: 45, uom: "Bag", stock: 22 },
  ];

  query = "";
  onlySelected = false;
  selected = new Set<string>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes["isOpen"] && this.isOpen) {
      this.selected = new Set();
      this.query = "";
      this.onlySelected = false;
    }
  }

  get visible() {
    const q = this.query.trim().toLowerCase();
    return this.catalog.filter(
      (p) =>
        (!q || p.name.toLowerCase().includes(q) || p.id.includes(q)) &&
        (!this.onlySelected || this.selected.has(p.id)),
    );
  }

  isOnOrder(p: CatalogProduct) {
    return this.addedIds.includes(p.id);
  }

  toggle(p: CatalogProduct) {
    if (this.isOnOrder(p)) return;
    this.selected.has(p.id) ? this.selected.delete(p.id) : this.selected.add(p.id);
  }

  done() {
    this.confirmed.emit(this.catalog.filter((p) => this.selected.has(p.id)));
  }

  handleClose() {
    this.close.emit();
  }
}
