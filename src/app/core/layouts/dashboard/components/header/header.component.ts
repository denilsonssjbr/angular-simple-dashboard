import { Component, inject } from '@angular/core';

import { HeaderComponent as ZardHeaderComponent } from "~/shared/ui/components/layout/header.component";
import { ZardIconComponent } from "~/shared/ui/components/icon/icon.component";
import { DarkModeService } from '~/shared/services/darkmode.service';
import { ZardButtonComponent } from '~/shared/ui/components/button/button.component';

@Component({
  selector: 'app-header',
  imports: [
    ZardHeaderComponent,
    ZardIconComponent,
    ZardButtonComponent
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private readonly darkmodeService = inject(DarkModeService);
  protected year = new Date().getFullYear();
 

  protected toggleTheme(): void {
    this.darkmodeService.toggleTheme();
  }
 
  protected getCurrentTheme(): 'light' | 'dark' {
    return this.darkmodeService.getCurrentTheme();
  }

}
