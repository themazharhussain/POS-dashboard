import { Directive, inject } from "@angular/core";
import { Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../core/services/toasty.service";

export interface PromotionRow {
  number: number;
  code: number;
  name: string;
}

/**
 * Shared behaviour for the promotion lists (coupons, coupon types, discount
 * offers, membership): a selectable table on the left and actions on the right.
 * There is no backend, so actions change the in-memory list and confirm with a toast.
 */
@Directive()
export abstract class PromotionListBase {
  /** Route of the form used by the Edit button. */
  protected abstract readonly editRoute: string;

  private readonly router = inject(Router);
  private readonly toasty = inject(ToastyService);
  private readonly translate = inject(TranslateService);

  public discountOffers: PromotionRow[] = [
    { number: 123, code: 101, name: "50%" },
    { number: 124, code: 102, name: "30%" },
    { number: 125, code: 103, name: "10%" },
    { number: 126, code: 104, name: "25%" },
    { number: 127, code: 105, name: "15%" },
    { number: 128, code: 106, name: "5%" },
    { number: 129, code: 107, name: "40%" },
    { number: 130, code: 108, name: "60%" },
    { number: 131, code: 109, name: "20%" },
    { number: 132, code: 110, name: "35%" },
  ];
  public activeRow: PromotionRow | undefined = this.discountOffers[0];

  setActiveRow(row: PromotionRow) {
    this.activeRow = row;
  }

  deleteActive() {
    const row = this.activeRow;
    if (!row) {
      this.toasty.info(this.translate.instant("COMMON.SELECT_ROW_FIRST"));
      return;
    }
    if (!confirm(this.translate.instant("COMMON.CONFIRM_DELETE", { name: `#${row.number}` }))) return;
    const i = this.discountOffers.indexOf(row);
    this.discountOffers = this.discountOffers.filter((r) => r !== row);
    this.activeRow = this.discountOffers[Math.min(i, this.discountOffers.length - 1)];
    this.toasty.success(this.translate.instant("COMMON.DELETED"));
  }

  generateVouchers() {
    if (!this.activeRow) return;
    this.toasty.success(
      this.translate.instant("PROMOTIONS.VOUCHERS_GENERATED", { count: 25, code: this.activeRow.code }),
    );
  }

  print() {
    window.print();
  }

  edit() {
    this.router.navigate([this.editRoute]);
  }
}
