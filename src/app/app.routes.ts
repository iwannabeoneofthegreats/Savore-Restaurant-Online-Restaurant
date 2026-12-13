import { Routes } from '@angular/router';
import { Main } from './pages/main/main';

export const routes: Routes = [

    {
        path: '', component: Main
    },

    {
        path: 'menu', loadComponent: () => import('./pages/menu/menu').then(m => m.Menu)
    },

    {
        path: 'menu/:id', loadComponent: () => import('./pages/product-details/product-details').then(m => m.ProductDetails)
    },

    {
        path:'auth/register', loadComponent: () => import('./auth/register/register').then(m => m.Register)
    },

    {
        path: 'auth/login', loadComponent: () => import('./auth/login/login').then(m => m.Login)
    },

    {
        path: 'profile', loadComponent: () => import('./pages/profile/profile').then(m => m.Profile)
    },

    {
        path: 'cart', loadComponent: () => import('./pages/cart/cart').then(m => m.Cart)
    },

    {
        path: 'forgot-password', loadComponent: () => import('./pages/forgot-password/forgot-password').then(m => m.ForgotPassword)
    }

    


    
];
