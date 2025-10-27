import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { Z_MODAL_DATA } from '~/shared/ui/components/dialog/dialog.service';
import { ZardInputDirective } from '~/shared/ui/components/input/input.directive';

export interface IDialogData {
  name: string;
  username: string;
}

@Component({
  selector: 'app-create-or-edit-product',
  imports: [FormsModule, ReactiveFormsModule, ZardInputDirective],
  templateUrl: './create-or-edit-product.component.html',
  styleUrl: './create-or-edit-product.component.css',
})
export class CreateOrEditProductComponent {
  private zData: IDialogData = inject(Z_MODAL_DATA);
 
  form = new FormGroup({
    name: new FormControl('Pedro Duarte'),
    username: new FormControl('@peduarte'),
  });
 
  constructor() {
    if (this.zData) {
      this.form.patchValue(this.zData);
    }
  }

}
