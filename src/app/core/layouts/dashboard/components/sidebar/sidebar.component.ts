import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

import {
  SidebarComponent as ZardSidebarComponent,
  SidebarGroupComponent,
  SidebarGroupLabelComponent
} from "~/shared/ui/components/layout/sidebar.component";
import { ZardIconComponent } from "~/shared/ui/components/icon/icon.component";
import { ZardButtonComponent } from '~/shared/ui/components/button/button.component';
import { ZardIcon } from '~/shared/ui/components/icon/icons';

interface Item {
  label: string;
  icon: ZardIcon;
  uri: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [
    ZardSidebarComponent,
    SidebarGroupComponent,
    ZardIconComponent,
    SidebarGroupLabelComponent,
    ZardButtonComponent
],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  private readonly router = inject(Router);
  protected items = signal<Item[]>([
    { label: 'Dashboard', icon: 'house', uri: '/dashboard' },
    { label: 'Products', icon: 'layers', uri: '/dashboard/products' },
    { label: 'Users', icon: 'users', uri: '/dashboard/users' }
  ]);

  protected onClickButton(uri: string): void {
    this.router.navigateByUrl(uri);
  }
}
