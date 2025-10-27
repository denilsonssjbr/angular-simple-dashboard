import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        loadChildren: () => import('~/features/dashboard/dashboard.routes').then(m => m.routes),
    },
    {
        path: 'dashboard/products',
        loadChildren: () => import('~/features/product/product.routes').then(m => m.routes),
    },
    {
        path: 'dashboard/users',
        loadChildren: () => import('~/features/user/user.routes').then(m => m.routes),
    }
];
