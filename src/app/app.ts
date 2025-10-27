import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { DarkModeService } from '~/shared/services/darkmode.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-dashboard');
  private readonly darkmodeService = inject(DarkModeService);
 
  public ngOnInit(): void {
    this.darkmodeService.initTheme();
  }

  protected toggleTheme(): void {
    this.darkmodeService.toggleTheme();
  }
 
  protected getCurrentTheme(): 'light' | 'dark' {
    return this.darkmodeService.getCurrentTheme();
  }
}
