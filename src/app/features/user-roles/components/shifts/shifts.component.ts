import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";
import { AssignShiftModalComponent } from "../assign-shift-modal/assign-shift-modal.component";
import { ChangeShiftModalComponent } from "../change-shift-modal/change-shift-modal.component";

@Component({
  selector: "shifts",
  imports: [
    CommonModule,
    TranslateModule,
    AssignShiftModalComponent,
    ChangeShiftModalComponent,
  ],
  templateUrl: "./shifts.component.html",
})
export class ShiftsComponent {
  constructor(
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  public showAddShiftModal = false;
  public showChangeShiftModal = false;

  openAssignShiftModal() {
    this.showAddShiftModal = true;
  }
  openChangeShiftModal() {
    this.showChangeShiftModal = true;
  }

  confirmAssignShift(confirmed: boolean) {
    this.showAddShiftModal = false;
    if (confirmed) {
      this.toasty.success(this.translate.instant("USER_ROLES.SHIFT_ASSIGNED"));
    }
  }
  confirmChangeShift(confirmed: boolean) {
    this.showChangeShiftModal = false;
    if (confirmed) {
      this.toasty.success(this.translate.instant("USER_ROLES.SHIFT_CHANGED"));
    }
  }
}
