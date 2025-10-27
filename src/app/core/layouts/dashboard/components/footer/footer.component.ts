import { Component } from '@angular/core';
import { FooterComponent  as ZardFooterComponent } from "~/shared/ui/components/layout/footer.component";

@Component({
  selector: 'app-footer',
  imports: [ZardFooterComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  protected currentYear = new Date().getFullYear();
}
