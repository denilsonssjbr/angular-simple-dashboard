import { Component } from '@angular/core';
import { ZardBreadcrumbModule } from '~/shared/ui/components/breadcrumb/breadcrumb.module';

@Component({
  selector: 'app-list-users',
  imports: [ZardBreadcrumbModule],
  templateUrl: './list-users.page.html',
  styleUrl: './list-users.page.css',
})
export class ListUsersPage {

}
