import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
    title: 'Accueil - DMB Matériaux de Construction'
  },
  {
    path: 'produits',
    loadComponent: () => import('./pages/products/products').then(m => m.Products),
    title: 'Produits - DMB Matériaux de Construction'
  },
  {
    path: 'a-propos',
    loadComponent: () => import('./pages/about/about').then(m => m.About),
    title: 'À propos - DMB Matériaux de Construction'
  },
  {
    path: 'realisations',
    loadComponent: () => import('./pages/portfolio/portfolio').then(m => m.Portfolio),
    title: 'Réalisations - DMB Matériaux de Construction'
  },
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog').then(m => m.Blog),
    title: 'Blog - DMB Matériaux de Construction'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then(m => m.Contact),
    title: 'Contact - DMB Matériaux de Construction'
  },
  {
    path: 'mentions-legales',
    loadComponent: () => import('./pages/legal/legal').then(m => m.Legal),
    title: 'Mentions Légales - DMB Matériaux de Construction'
  }
];
