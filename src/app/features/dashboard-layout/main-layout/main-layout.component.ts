import { NgClass } from "@angular/common";
import { Component, HostListener, inject, signal } from "@angular/core";
import { NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { filter } from "rxjs/operators";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { SidebarComponent } from "../../../layout/sidebar/sidebar.component";
import { HeaderComponent } from "../../../layout/header/header.component";

@Component({
  selector: "app-main-layout",
  imports: [NgClass, SidebarComponent, HeaderComponent, RouterOutlet],
  templateUrl: "./main-layout.component.html",
})
export class MainLayoutComponent {
  /** Off-canvas sidebar state. Only matters below the lg breakpoint. */
  public readonly sidebarOpen = signal(false);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.sidebarOpen.set(false));
  }

  toggleSidebar() {
    this.sidebarOpen.update((open) => !open);
  }

  closeSidebar() {
    this.sidebarOpen.set(false);
  }

  @HostListener("document:keydown.escape")
  onEscape() {
    this.closeSidebar();
  }
}
