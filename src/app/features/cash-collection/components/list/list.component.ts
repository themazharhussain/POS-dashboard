import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { DAILY_CASH } from "../../data/daily-cash";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-list",
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: "./list.component.html",
})
export class ListComponent {
  public dailyCash: any[] = DAILY_CASH;
  public empReports: any[] = [
    {
      empId: "EMP001",
      empName: "Ali Raza",
      balance: 12000,
      cash: 7000,
      card: 3000,
      coupens: 1000,
      receipt: 11000,
      leftoverAmount: 500,
      difference: 1000,
      netTotal: 12000,
      status: "Submitted",
    },
    {
      empId: "EMP002",
      empName: "Sana Tariq",
      balance: 15000,
      cash: 8000,
      card: 5000,
      coupens: 1500,
      receipt: 14800,
      leftoverAmount: 200,
      difference: 200,
      netTotal: 15000,
      status: "Pending",
    },
    {
      empId: "EMP003",
      empName: "Usman Ghani",
      balance: 9000,
      cash: 6000,
      card: 2000,
      coupens: 500,
      receipt: 8700,
      leftoverAmount: 300,
      difference: 300,
      netTotal: 9000,
      status: "Approval Pending",
    },
    {
      empId: "EMP004",
      empName: "Fatima Noor",
      balance: 11000,
      cash: 6000,
      card: 4000,
      coupens: 500,
      receipt: 10500,
      leftoverAmount: 500,
      difference: 500,
      netTotal: 11000,
      status: "Re-Count",
    },
  ];
  public bankDeposit: any[] = [
    {
      empId: "EMP001",
      empName: "Ali Raza",
      submitted: 24000,
      balance: 50000,
    },
    {
      empId: "EMP002",
      empName: "Sana Tariq",
      submitted: 24000,
      balance: 50000,
    },
    {
      empId: "EMP003",
      empName: "Usman Ghani",
      submitted: 24000,
      balance: 50000,
    },
  ];
  public cashCounters: any[] = [
    {
      counterId: "01",
      assignedCashiers: [
        {
          name: "Ali Raza",
          avatar: "https://ui-avatars.com/api/?name=Ali+Raza&background=random",
        },
        {
          name: "Ahmed Khan",
          avatar:
            "https://ui-avatars.com/api/?name=Ahmed+Khan&background=random",
        },
      ],
      balance: 12000,
      cash: 7000,
      card: 3000,
      coupens: 1000,
      receipt: 11000,
      leftoverAmount: 500,
      difference: 1000,
      netTotal: 12000,
      status: "Submitted",
    },
    {
      counterId: "02",
      assignedCashiers: [
        {
          name: "Sana Tariq",
          avatar:
            "https://ui-avatars.com/api/?name=Sana+Tariq&background=random",
        },
        {
          name: "Maria Shah",
          avatar:
            "https://ui-avatars.com/api/?name=Maria+Shah&background=random",
        },
      ],
      balance: 15000,
      cash: 8000,
      card: 5000,
      coupens: 1500,
      receipt: 14800,
      leftoverAmount: 200,
      difference: 200,
      netTotal: 15000,
      status: "Pending",
    },
    {
      counterId: "03",
      assignedCashiers: [
        {
          name: "Usman Ghani",
          avatar:
            "https://ui-avatars.com/api/?name=Usman+Ghani&background=random",
        },
        {
          name: "Bilal Aslam",
          avatar:
            "https://ui-avatars.com/api/?name=Bilal+Aslam&background=random",
        },
      ],
      balance: 9000,
      cash: 6000,
      card: 2000,
      coupens: 500,
      receipt: 8700,
      leftoverAmount: 300,
      difference: 300,
      netTotal: 9000,
      status: "Approval Pending",
    },
    {
      counterId: "04",
      assignedCashiers: [
        {
          name: "Fatima Noor",
          avatar:
            "https://ui-avatars.com/api/?name=Fatima+Noor&background=random",
        },
        {
          name: "Hina Malik",
          avatar:
            "https://ui-avatars.com/api/?name=Hina+Malik&background=random",
        },
      ],
      balance: 11000,
      cash: 6000,
      card: 4000,
      coupens: 500,
      receipt: 10500,
      leftoverAmount: 500,
      difference: 500,
      netTotal: 11000,
      status: "Re-Count",
    },
  ];

  public tabs: string[] = [
    "Daily Cash",
    "Bank Deposits",
    "Employee Reports",
    "Cash Counters",
  ];

  public cashCollectionTabTranslationMap: any = {
    "Daily Cash": "CASH_COLLECTION.DAILY_CASH",
    "Bank Deposits": "CASH_COLLECTION.BANK_DEPOSITS",
    "Employee Reports": "CASH_COLLECTION.EMPLOYEE_REPORTS",
    "Cash Counters": "CASH_COLLECTION.CASH_COUNTERS",
  };

  public activeTab = "Daily Cash";

  public readonly sortOptions = [
    { key: "id", label: "CASH_COLLECTION.SORT_DEFAULT" },
    { key: "name", label: "CASH_COLLECTION.SORT_NAME" },
    { key: "netDesc", label: "CASH_COLLECTION.SORT_NET_DESC" },
    { key: "netAsc", label: "CASH_COLLECTION.SORT_NET_ASC" },
    { key: "diffDesc", label: "CASH_COLLECTION.SORT_DIFF_DESC" },
  ];
  public sortKey = "id";

  get sortedDailyCash(): any[] {
    const rows = [...this.dailyCash];
    switch (this.sortKey) {
      case "name":
        return rows.sort((a, b) => a.empName.localeCompare(b.empName));
      case "netDesc":
        return rows.sort((a, b) => b.netTotal - a.netTotal);
      case "netAsc":
        return rows.sort((a, b) => a.netTotal - b.netTotal);
      case "diffDesc":
        return rows.sort((a, b) => b.difference - a.difference);
      default:
        return rows;
    }
  }
  constructor(private router: Router) {}

  setActiveTab(tab: any) {
    this.activeTab = tab;
  }

  goToDetails(cash: any) {
    this.router.navigate(["/cash-collection/cash-detail", cash.empId]);
  }
}
