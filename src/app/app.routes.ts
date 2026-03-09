import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./core/layouts/home/landing-page/landing-page.component').then(m => m.LandingPageComponent)
    },
    {
        path: 'about',
        loadComponent: () => import('./core/layouts/about/about-us/about-us.component').then(m => m.AboutUsComponent)
    },
    {
        path: 'services',
        loadComponent: () => import('./core/layouts/our-services/services-page/services.component').then(m => m.ServicesComponent)
    },
    {
        path: 'designs',
        loadComponent: () => import('./core/layouts/designs/our-designs/our-designs.component').then(m => m.OurDesignsComponent)
    },
    {
        path: 'contact',
        loadComponent: () => import('./core/layouts/contact-us/contact-us/contact-us.component').then(m => m.ContactUsComponent)
    }, {
        path: '**',
        loadComponent: () => import('./core/layouts/not-found/not-found/not-found.component').then(m => m.NotFoundComponent)
    }
];
