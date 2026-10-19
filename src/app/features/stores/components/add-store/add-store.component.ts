import { CommonModule, Location } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";
import { CreateEmployeeModalComponent } from "../../../../shared/create-employee-modal/create-employee-modal.component";

interface ShiftRow {
  name: string;
  manual: boolean;
  fromDate: string;
  fromTime: string;
  toTime: string;
}

interface CounterRow {
  fromDate: string;
  fromTime: string;
  toTime: string;
}

@Component({
  selector: "app-add-store",
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    CreateEmployeeModalComponent,
  ],
  templateUrl: "./add-store.component.html",
})
export class AddStoreComponent {
  public storeTabs: string[] = [
    "General",
    "Accounting",
    "Shifts",
    "Employees",
    "Cash Counters",
    "Inventory",
  ];

  public storeTabTranslationMap: any = {
    General: "STORES_LOCATIONS.GENERAL",
    Accounting: "STORES_LOCATIONS.ACCOUNTING",
    Shifts: "STORES_LOCATIONS.SHIFTS_TAB",
    Employees: "STORES_LOCATIONS.EMPLOYEES",
    "Cash Counters": "STORES_LOCATIONS.CASH_COUNTERS",
    Inventory: "STORES_LOCATIONS.INVENTORY",
  };

  public employees = [
    { id: "E001", name: "Amir Syafiq", surname: "Syafiq", position: "Manager" },
    {
      id: "E002",
      name: "Fatima Noor",
      surname: "Noor",
      position: "HR Officer",
    },
    {
      id: "E003",
      name: "Ali Khan",
      surname: "Khan",
      position: "Software Engineer",
    },
    { id: "E004", name: "Zainab Ali", surname: "Ali", position: "UX Designer" },
    {
      id: "E005",
      name: "Bilal Ahmed",
      surname: "Ahmed",
      position: "DevOps Engineer",
    },
    { id: "E006", name: "Sara Iqbal", surname: "Iqbal", position: "Recruiter" },
    { id: "E007", name: "Hamza Tariq", surname: "Tariq", position: "Intern" },
  ];

  public storeActiveTab: string = this.storeTabs[0];
  public currentActiveTabIndex: number = 0;
  public readonly cashCounterLimit = 4;
  public readonly regions = [
    "Riyadh",
    "Makkah",
    "Madinah",
    "Eastern Province",
    "Qassim",
    "Asir",
    "Tabuk",
    "Hail",
    "Jazan",
  ];
  public state = this.regions[0];
  public employeeQuery = "";
  public shifts: ShiftRow[] = [this.newShift()];
  public cashCounters: CounterRow[] = [this.newCounter()];

  constructor(
    private location: Location,
    private router: Router,
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  get filteredEmployees() {
    const q = this.employeeQuery.trim().toLowerCase();
    return q
      ? this.employees.filter((e) =>
          `${e.id} ${e.name} ${e.position}`.toLowerCase().includes(q),
        )
      : this.employees;
  }

  private newShift(): ShiftRow {
    return { name: "", manual: false, fromDate: "", fromTime: "", toTime: "" };
  }
  private newCounter(): CounterRow {
    return { fromDate: "", fromTime: "", toTime: "" };
  }

  setActiveTab(tab: string) {
    this.storeActiveTab = tab;
  }
  nextTab() {
    const index = this.storeTabs.indexOf(this.storeActiveTab);
    if (index < this.storeTabs.length - 1) {
      this.storeActiveTab = this.storeTabs[index + 1];
    }
  }
  previousTab() {
    const index = this.storeTabs.indexOf(this.storeActiveTab);
    if (index > 0) {
      this.storeActiveTab = this.storeTabs[index - 1];
    }
  }
  cancel() {
    this.toasty.info(this.translate.instant("COMMON.CANCELLED"));
    this.router.navigate(["/stores"]);
  }

  finish() {
    this.toasty.success(this.translate.instant("STORES_LOCATIONS.STORE_CREATED"));
    this.router.navigate(["/stores"]);
  }
  goBack() {
    this.location.back();
  }
  /** The last row is the "new" row: adding keeps it and opens a fresh one. */
  addShift() {
    this.shifts = [...this.shifts, this.newShift()];
  }
  deleteShift(i: number) {
    this.shifts = this.shifts.filter((_, idx) => idx !== i);
  }
  addCashCounter() {
    if (this.cashCounters.length >= this.cashCounterLimit) return;
    this.cashCounters = [...this.cashCounters, this.newCounter()];
  }
  deleteCashCounter(i: number) {
    this.cashCounters = this.cashCounters.filter((_, idx) => idx !== i);
  }
  removeEmployee(emp: { id: string; name: string }) {
    this.employees = this.employees.filter((e) => e !== emp);
    this.toasty.info(this.translate.instant("STORES_LOCATIONS.EMPLOYEE_REMOVED", { name: emp.name }));
  }
  public showModal = false;

  openModal() {
    this.showModal = true;
  }

  confirmCreateEmployee(confirmed: boolean) {
    this.showModal = false;
    if (confirmed) {
      this.toasty.success(this.translate.instant("STORES_LOCATIONS.EMPLOYEE_ADDED"));
    }
  }
}
