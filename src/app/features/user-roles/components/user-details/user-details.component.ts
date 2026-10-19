import { Component, EventEmitter, Input, OnChanges, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";

@Component({
  selector: "user-details",
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: "./user-details.component.html",
})
export class UserDetailsComponent implements OnChanges {
  @Input() user: any = { id: "", name: "", sName: "" };
  @Output() deleted = new EventEmitter<any>();

  draft: any = {};
  editing = false;
  scanning = false;

  constructor(
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  ngOnChanges() {
    this.editing = false;
    this.draft = this.withDefaults(this.user);
  }

  private withDefaults(u: any) {
    return {
      phone: `+966 5${u.id.slice(0, 2)} ${u.id.slice(2, 5)} ${u.id.slice(5, 8)}`,
      email: `${u.name}.${u.sName}@example.com`.toLowerCase(),
      ...u,
    };
  }

  cancel() {
    this.ngOnChanges();
  }

  save() {
    Object.assign(this.user, this.draft);
    this.editing = false;
    this.toasty.success(this.translate.instant("USER_ROLES.USER_UPDATED", { name: `${this.user.name} ${this.user.sName}` }));
  }

  remove() {
    const name = `${this.user.name} ${this.user.sName}`;
    if (!confirm(this.translate.instant("COMMON.CONFIRM_DELETE", { name }))) return;
    this.deleted.emit(this.user);
    this.toasty.success(this.translate.instant("COMMON.DELETED"));
  }

  /** Simulated scanner: there is no fingerprint device in the demo. */
  addFingerprints() {
    this.scanning = true;
    setTimeout(() => {
      this.scanning = false;
      this.toasty.success(this.translate.instant("USER_ROLES.FINGERPRINT_ADDED", { name: this.user.name }));
    }, 1500);
  }
}
