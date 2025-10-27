import { Component, inject } from '@angular/core';
import { RouterOutlet } from "@angular/router";

import { ContentComponent } from '~/shared/ui/components/layout/content.component';
import { LayoutComponent } from "~/shared/ui/components/layout/layout.component";
import { DarkModeService } from '~/shared/services/darkmode.service';
import { HeaderComponent } from "./components/header/header.component";
import { SidebarComponent } from "./components/sidebar/sidebar.component";
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    LayoutComponent,
    ContentComponent,
    FooterComponent,
    RouterOutlet,
    HeaderComponent,
    SidebarComponent
],
  templateUrl: './dashboard.layout.html',
  styleUrl: './dashboard.layout.css',
})
export class DashboardLayout {

  private readonly darkmodeService = inject(DarkModeService);
  protected year = new Date().getFullYear();
 

  protected toggleTheme(): void {
    this.darkmodeService.toggleTheme();
  }
 
  protected getCurrentTheme(): 'light' | 'dark' {
    return this.darkmodeService.getCurrentTheme();
  }

}
