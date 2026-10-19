import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { ToastyService } from "../../../../core/services/toasty.service";

type TabId = "general" | "store" | "employee" | "cart" | "print";

export interface AppSettings {
  businessName: string;
  currency: string;
  timezone: string;
  dateFormat: string;
  language: string;
  defaultStore: string;
  vatRate: number;
  openingTime: string;
  closingTime: string;
  lowStock: number;
  allowNegative: boolean;
  shiftHours: number;
  requirePin: boolean;
  fingerprint: boolean;
  maxDiscount: number;
  rounding: string;
  holdCarts: boolean;
  customerRequired: boolean;
  paper: string;
  headerText: string;
  footerText: string;
  showLogo: boolean;
  showVat: boolean;
  autoPrint: boolean;
}

const STORAGE_KEY = "pos-settings";

const DEFAULTS: AppSettings = {
  businessName: "NasPos Retail",
  currency: "SAR",
  timezone: "Asia/Riyadh",
  dateFormat: "DD/MM/YYYY",
  language: "en",
  defaultStore: "0326",
  vatRate: 15,
  openingTime: "08:00",
  closingTime: "23:00",
  lowStock: 5,
  allowNegative: false,
  shiftHours: 8,
  requirePin: true,
  fingerprint: true,
  maxDiscount: 10,
  rounding: "0.05",
  holdCarts: true,
  customerRequired: false,
  paper: "80mm",
  headerText: "Welcome to NasPos",
  footerText: "Thank you for shopping with us",
  showLogo: true,
  showVat: true,
  autoPrint: false,
};

@Component({
  selector: "app-general-settings",
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: "./general-settings.component.html",
})
export class GeneralSettingsComponent {
  public readonly tabs: { id: TabId; label: string; icon: string }[] = [
    { id: "general", label: "SETTINGS_PAGE.TAB_GENERAL", icon: "fas fa-sliders-h" },
    { id: "store", label: "SETTINGS_PAGE.TAB_STORE", icon: "fas fa-store" },
    { id: "employee", label: "SETTINGS_PAGE.TAB_EMPLOYEE", icon: "fas fa-user-clock" },
    { id: "cart", label: "SETTINGS_PAGE.TAB_CART", icon: "fas fa-shopping-basket" },
    { id: "print", label: "SETTINGS_PAGE.TAB_PRINT", icon: "fas fa-print" },
  ];
  public activeTab: TabId = "general";

  public readonly currencies = ["SAR", "AED", "PKR", "USD", "GBP", "EUR"];
  public readonly timezones = ["Asia/Riyadh", "Asia/Dubai", "Asia/Karachi", "Europe/London", "America/New_York"];
  public readonly dateFormats = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"];
  public readonly stores = [
    { id: "0326", name: "Qadsiya, Tabuk" },
    { id: "0327", name: "Al Noor, Riyadh" },
    { id: "0328", name: "Al Salam, Jeddah" },
  ];
  public readonly roundings = ["0.01", "0.05", "0.10", "0.25", "1.00"];
  public readonly papers = ["58mm", "80mm", "A4"];

  public settings: AppSettings = this.load();

  constructor(
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  setActiveTab(tab: TabId) {
    this.activeTab = tab;
  }

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    this.toasty.success(this.translate.instant("SETTINGS_PAGE.SAVED"));
  }

  reset() {
    this.settings = { ...DEFAULTS };
    localStorage.removeItem(STORAGE_KEY);
    this.toasty.info(this.translate.instant("SETTINGS_PAGE.RESET_DONE"));
  }

  testPrint() {
    window.print();
  }

  private load(): AppSettings {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULTS, ...JSON.parse(saved) } : { ...DEFAULTS };
    } catch {
      return { ...DEFAULTS };
    }
  }
}
