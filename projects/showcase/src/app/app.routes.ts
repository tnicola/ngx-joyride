import { Routes } from '@angular/router';
import { OverviewComponent } from './pages/overview.component';
import { AnalyticsComponent } from './pages/analytics.component';
import { SettingsComponent } from './pages/settings.component';

export const SHOWCASE_ROUTES: Routes = [
  { path: '', redirectTo: 'overview', pathMatch: 'full' },
  { path: 'overview', component: OverviewComponent },
  { path: 'analytics', component: AnalyticsComponent },
  { path: 'settings', component: SettingsComponent },
  { path: '**', redirectTo: 'overview' }
];
