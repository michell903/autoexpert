import { Routes } from '@angular/router';
import { authGuard } from './auth';
import { LoginComponent } from './pages/login.component';
import { AdminLayoutComponent } from './pages/admin-layout.component';
import { TechLayoutComponent } from './pages/tech-layout.component';
import {
  AdminDashboardPageComponent,
  AdminRulesPageComponent,
  AdminStatsPageComponent,
  AdminSymptomsPageComponent,
  AdminUsersPageComponent
} from './pages/admin-pages.component';
import {
  DiagnosisPageComponent,
  HistoryPageComponent,
  TechDashboardPageComponent,
  VehiclesPageComponent
} from './pages/tech-pages.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginComponent },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    data: { role: 'admin' },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: AdminDashboardPageComponent },
      { path: 'usuarios', component: AdminUsersPageComponent },
      { path: 'sintomas', component: AdminSymptomsPageComponent },
      { path: 'reglas', component: AdminRulesPageComponent },
      { path: 'estadisticas', component: AdminStatsPageComponent }
    ]
  },
  {
    path: 'tecnico',
    component: TechLayoutComponent,
    canActivate: [authGuard],
    data: { role: 'tecnico' },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: TechDashboardPageComponent },
      { path: 'vehiculos', component: VehiclesPageComponent },
      { path: 'diagnostico', component: DiagnosisPageComponent },
      { path: 'historial', component: HistoryPageComponent }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
