import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { ZardBreadcrumbModule } from '~/shared/ui/components/breadcrumb/breadcrumb.module';
import { ZardButtonComponent } from "~/shared/ui/components/button/button.component";
import { ZardIconComponent } from "~/shared/ui/components/icon/icon.component";
import { IProduct } from '~/features/product/models/interfaces/product.intertace';
import { ZardTableModule } from '~/shared/ui/components/table/table.module';
import { CreateOrEditProductComponent, IDialogData } from '~/features/product/components/create-or-edit-product/create-or-edit-product.component';
import { ZardDialogService } from '~/shared/ui/components/dialog/dialog.service';
import { PRODUCTS } from '~/features/product/models/interfaces/product.mock';

@Component({
  selector: 'app-list-products',
  imports: [ZardBreadcrumbModule, ZardButtonComponent, ZardIconComponent, ZardTableModule, CurrencyPipe],
  templateUrl: './list-products.page.html',
  styleUrl: './list-products.page.css',
})
export class ListProductsPage {
  private dialogService = inject(ZardDialogService);
  protected products = signal<IProduct[]>(PRODUCTS);

  protected openDialog() {
    this.dialogService.create({
      zTitle: 'Edit Profile',
      zDescription: `Make changes to your profile here. Click save when you're done.`,
      zContent: CreateOrEditProductComponent,
      zData: {
        name: 'Samuel Rizzon',
        username: '@samuelrizzondev',
      } as IDialogData,
      zOkText: 'Save changes',
      zOnOk: instance => {
        console.log('Form submitted:', instance.form.value);
      },
      zWidth: '425px',
    });
  }
}
