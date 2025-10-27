import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('~/core/layouts/dashboard/dashboard.layout').then(m => m.DashboardLayout),
        children: [
            {
                path: '',
                loadComponent: () => import('~/features/product/pages/list-products/list-products.page').then(m => m.ListProductsPage),
            }
        ]
    }
];