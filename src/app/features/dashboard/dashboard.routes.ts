import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('~/core/layouts/dashboard/dashboard.layout').then(m => m.DashboardLayout),
        children: [
            {
                path: '',
                loadComponent: () => import('~/features/dashboard/pages/dashboard/dashboard.page').then(m => m.DashboardPage),
            }
        ]
    }
];