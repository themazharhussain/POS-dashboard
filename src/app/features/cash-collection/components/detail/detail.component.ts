import { CommonModule, Location } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";
import { DAILY_CASH } from "../../data/daily-cash";

@Component({
  selector: "app-detail",
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: "./detail.component.html",
})
export class DetailComponent {
  public employeeData: any;
  public notes = [
    { quantity: 33, denomination: 500 },
    { quantity: 33, denomination: 100 },
    { quantity: 33, denomination: 50 },
    { quantity: 33, denomination: 20 },
    { quantity: 33, denomination: 10 },
    { quantity: 33, denomination: 5 },
    { quantity: 33, denomination: 1 },
  ];
  public creditCards = [
  { cardType: 'Visa', amount: 12000 },
  { cardType: 'Mada', amount: 7000 },
  { cardType: 'Mastercard', amount: 5000 },
];


  private readonly statusKeys: Record<string, string> = {
    Accepted: "CASH_COLLECTION.ACCEPTED",
    Rejected: "CASH_COLLECTION.REJECTED",
    "Re-Count": "CASH_COLLECTION.RE_COUNT",
  };

  constructor(
    route: ActivatedRoute,
    private location: Location,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {
    // Looked up from the URL, so the page survives a refresh or a shared link.
    const id = route.snapshot.paramMap.get("id");
    this.employeeData = DAILY_CASH.find((row) => row.empId === id);
  }

  setStatus(status: "Accepted" | "Rejected" | "Re-Count") {
    this.employeeData.status = status;
    const msg = this.translate.instant("CASH_COLLECTION.STATUS_CHANGED", {
      name: this.employeeData.empName,
      status: this.translate.instant(this.statusKeys[status]),
    });
    status === "Accepted" ? this.toasty.success(msg) : this.toasty.warning(msg);
  }

  print() {
    window.print();
  }
  goBack() {
    this.location.back();
  }
}
