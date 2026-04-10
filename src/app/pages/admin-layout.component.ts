import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth';
import { adminNav } from '../mock-data';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, IconComponent],
  template: `
    <div class="dashboard-shell">
      <header class="app-topbar">
        <button type="button" class="menu-toggle" (click)="sidebarOpen = !sidebarOpen">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <strong>AUTOEXPERT</strong>
      </header>

      @if (sidebarOpen) {
        <button type="button" class="sidebar-backdrop" (click)="sidebarOpen = false" aria-label="Cerrar menú"></button>
      }

      <aside class="sidebar overlay-sidebar" [class.open]="sidebarOpen">
        <div class="brand-block">
          <h1>AUTOEXPERT</h1>
          <p>Sistema de Diagnóstico</p>
        </div>
        <div class="user-block">
          <span>Bienvenido</span>
          <strong>Administrador</strong>
          <small>Administrador</small>
        </div>
        <nav class="sidebar-nav">
          @for (item of nav; track item.route) {
            <a [routerLink]="item.route" routerLinkActive="active-link" class="nav-link">
              <app-icon [name]="item.icon" />
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>
        <a routerLink="/login" class="logout-link" (click)="logout()">
          <app-icon name="logout" />
          <span>Cerrar sesión</span>
        </a>
      </aside>
      <section class="dashboard-content"><router-outlet /></section>
    </div>
  `
})
export class AdminLayoutComponent {
  readonly nav = adminNav;
  sidebarOpen = false;

  constructor(private readonly auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }
}
