import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export type UserRole = 'admin' | 'tecnico';

interface SessionUser {
  role: UserRole;
  name: string;
  subtitle: string;
  email: string;
}

const STORAGE_KEY = 'autoexpert-session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly adminUser: SessionUser = {
    role: 'admin',
    name: 'Administrador',
    subtitle: 'Administrador',
    email: 'admin@autoexpert.com'
  };

  private readonly techUser: SessionUser = {
    role: 'tecnico',
    name: 'Carlos Méndez',
    subtitle: 'Técnico Mecánico',
    email: 'tecnico@autoexpert.com'
  };

  login(email: string, password: string): SessionUser | null {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();

    if (normalizedEmail === 'admin@autoexpert.com' && normalizedPassword === 'admin123') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.adminUser));
      return this.adminUser;
    }

    if (normalizedEmail === 'tecnico@autoexpert.com' && normalizedPassword === 'tecnico123') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.techUser));
      return this.techUser;
    }

    return null;
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  getSession(): SessionUser | null {
    const session = localStorage.getItem(STORAGE_KEY);
    return session ? (JSON.parse(session) as SessionUser) : null;
  }
}

export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const session = auth.getSession();
  const allowedRole = route.data['role'] as UserRole | undefined;

  if (!session) {
    return router.createUrlTree(['/login']);
  }

  if (allowedRole && session.role !== allowedRole) {
    return router.createUrlTree([session.role === 'admin' ? '/admin/dashboard' : '/tecnico/dashboard']);
  }

  return true;
};
