import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('~/core/layouts/dashboard/dashboard.layout').then(m => m.DashboardLayout),
        children: [
            {
                path: '',
                loadComponent: () => import('~/features/user/pages/list-users/list-users.page').then(m => m.ListUsersPage),
            }
        ]
    }
];