import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main class="login-shell">
      <section class="login-card">
        <div class="brand-panel">
          <div class="brand-content">
            <h1>AUTOEXPERT</h1>
            <p class="brand-copy">Sistema experto de diagnóstico automotriz</p>
            <ul class="feature-list">
              <li><span class="feature-icon">🚗</span><span>Diagnóstico inteligente</span></li>
              <li><span class="feature-icon">⚙️</span><span>Análisis de fallas del motor</span></li>
              <li><span class="feature-icon">📊</span><span>Recomendaciones automáticas</span></li>
            </ul>
          </div>
        </div>

        <div class="form-panel">
          <div class="form-content">
            <h2>Iniciar sesión</h2>
            <form class="login-form" (ngSubmit)="submit()">
              <input [(ngModel)]="email" (ngModelChange)="clearError()" name="email" type="email" placeholder="Correo electrónico" aria-label="Correo electrónico" />
              <input [(ngModel)]="password" (ngModelChange)="clearError()" name="password" type="password" placeholder="Contraseña" aria-label="Contraseña" />
              <button type="submit">Ingresar</button>
            </form>
            @if (errorMessage) {
              <div class="login-error">{{ errorMessage }}</div>
            }
            <p class="signup-text">¿No tienes cuenta? <a href="#">Crear cuenta</a></p>
          </div>
        </div>
      </section>
    </main>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private readonly router: Router,
    private readonly auth: AuthService
  ) {}

  submit(): void {
    if (!this.email.trim() || !this.password.trim()) {
      this.errorMessage = 'Debes ingresar correo y contraseña.';
      return;
    }

    const session = this.auth.login(this.email, this.password);

    if (!session) {
      this.errorMessage = 'El correo o la contraseña es incorrecta.';
      return;
    }

    this.errorMessage = '';
    void this.router.navigateByUrl(session.role === 'admin' ? '/admin/dashboard' : '/tecnico/dashboard');
  }

  clearError(): void {
    if (this.errorMessage) {
      this.errorMessage = '';
    }
  }
}
