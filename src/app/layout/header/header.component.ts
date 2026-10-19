import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, input, output } from "@angular/core";
import { TranslateService, TranslateModule } from "@ngx-translate/core";
import { AuthService } from "../../core/services/auth.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [TranslateModule, CommonModule],
  templateUrl: "./header.component.html",
})
export class HeaderComponent {
  /** Whether the mobile drawer is open, for the menu button's state. */
  public readonly sidebarOpen = input(false);
  public readonly menuToggle = output<void>();

  public currentLang: string = "en";
  public languageDropdownOpen = false;
  public userProfileOpen = false;
  public notificationsOpen = false;

  public readonly notifications = [
    { icon: "fas fa-box-open", text: "Tomato is down to 2 kg", time: "5m" },
    { icon: "fas fa-exclamation-triangle", text: "Salt is out of stock", time: "1h" },
    { icon: "fas fa-file-invoice", text: "Purchase order PO-1042 received", time: "3h" },
  ];

  constructor(
    private translate: TranslateService,
    private router: Router,
    private authService: AuthService,
    private eRef: ElementRef,
  ) {
    const savedLang = localStorage.getItem("preferredLanguage") || "en";
    this.currentLang = savedLang;
    this.translate.setDefaultLang("en");
    this.translate.use(savedLang);
    this.applyDirection(savedLang);
  }

  toggleLanguageDropdown() {
    this.languageDropdownOpen = !this.languageDropdownOpen;
    this.userProfileOpen = false;
    this.notificationsOpen = false;
  }

  toggleUserProfile() {
    this.userProfileOpen = !this.userProfileOpen;
    this.languageDropdownOpen = false;
    this.notificationsOpen = false;
  }

  toggleNotifications() {
    this.notificationsOpen = !this.notificationsOpen;
    this.languageDropdownOpen = false;
    this.userProfileOpen = false;
  }

  goToProfile() {
    this.userProfileOpen = false;
    this.router.navigate(["/settings"]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(["/login"]);
  }

  changeLang(lang: string) {
    this.currentLang = lang;
    this.translate.use(lang);
    localStorage.setItem("preferredLanguage", lang);
    this.languageDropdownOpen = false;
    this.applyDirection(lang);
  }

  private applyDirection(lang: string) {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }

  /** Closes any open dropdown when the click lands outside the header. */
  @HostListener("document:click", ["$event"])
  onClickOutside(event: MouseEvent) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.closeMenus();
    }
  }

  @HostListener("document:keydown.escape")
  closeMenus() {
    this.languageDropdownOpen = false;
    this.userProfileOpen = false;
    this.notificationsOpen = false;
  }
}
