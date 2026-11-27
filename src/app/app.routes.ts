import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Public landing (no layout)
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/landing.component').then((m) => m.LandingPageComponent),
  },
  // Public / standalone auth + utility
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login.component').then((m) => m.LoginPageComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register.component').then((m) => m.RegisterPageComponent),
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./pages/forgot-password.component').then((m) => m.ForgotPasswordPageComponent),
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./pages/reset-password.component').then((m) => m.ResetPasswordPageComponent),
  },
  {
    path: 'maintenance',
    loadComponent: () => import('./pages/maintenance.component').then((m) => m.MaintenancePageComponent),
  },
  {
    path: 'coming-soon',
    loadComponent: () => import('./pages/coming-soon.component').then((m) => m.ComingSoonPageComponent),
  },
  // Authenticated admin (AppLayout)
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./components/layout/app-layout.component').then((m) => m.LayoutComponent),
    children: [
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard.component').then((m) => m.DashboardPageComponent) },
      // PMS — Gestão de Imóveis
      { path: 'imoveis', loadComponent: () => import('./pages/imoveis.component').then((m) => m.ImoveisPageComponent) },
      { path: 'unidades', loadComponent: () => import('./pages/unidades.component').then((m) => m.UnidadesPageComponent) },
      { path: 'inquilinos', loadComponent: () => import('./pages/inquilinos.component').then((m) => m.InquilinosPageComponent) },
      { path: 'contratos', loadComponent: () => import('./pages/contratos.component').then((m) => m.ContratosPageComponent) },
      { path: 'manutencoes', loadComponent: () => import('./pages/manutencoes.component').then((m) => m.ManutencoesPageComponent) },
      // Reports / Charts
      { path: 'charts', loadComponent: () => import('./pages/charts.component').then((m) => m.ChartsPageComponent) },
      // Financial
      { path: 'invoice', loadComponent: () => import('./pages/invoice.component').then((m) => m.InvoicePageComponent) },
      { path: 'billing', loadComponent: () => import('./pages/billing.component').then((m) => m.BillingPageComponent) },
      // Communication
      { path: 'inbox', loadComponent: () => import('./pages/inbox.component').then((m) => m.InboxPageComponent) },
      // Account
      { path: 'profile', loadComponent: () => import('./pages/profile.component').then((m) => m.ProfilePageComponent) },
      { path: 'settings', loadComponent: () => import('./pages/settings.component').then((m) => m.SettingsPageComponent) },
      // Kept for template showcase (not linked in sidebar)
      { path: 'forms', loadComponent: () => import('./pages/forms.component').then((m) => m.FormsPageComponent) },
      { path: 'tables', loadComponent: () => import('./pages/tables.component').then((m) => m.TablesPageComponent) },
      { path: 'components', loadComponent: () => import('./pages/components.component').then((m) => m.ComponentsPageComponent) },
      { path: 'ui-advanced', loadComponent: () => import('./pages/ui-advanced.component').then((m) => m.UiAdvancedPageComponent) },
      { path: 'typography', loadComponent: () => import('./pages/typography.component').then((m) => m.TypographyPageComponent) },
      { path: 'integrations', loadComponent: () => import('./pages/integrations.component').then((m) => m.IntegrationsPageComponent) },
      { path: 'pricing', loadComponent: () => import('./pages/pricing.component').then((m) => m.PricingPageComponent) },
      { path: 'files', loadComponent: () => import('./pages/file-manager.component').then((m) => m.FileManagerPageComponent) },
      { path: 'gallery', loadComponent: () => import('./pages/gallery.component').then((m) => m.GalleryPageComponent) },
      { path: 'docs', loadComponent: () => import('./pages/documentation.component').then((m) => m.DocumentationPageComponent) },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found.component').then((m) => m.NotFoundPageComponent),
  },
];
