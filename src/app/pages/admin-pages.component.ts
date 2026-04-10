import { Component } from '@angular/core';
import { adminActivity, adminRules, adminStats, adminUsers, symptomCategories } from '../mock-data';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-admin-dashboard-page',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section class="page-head">
      <h2>Dashboard del Administrador</h2>
      <p>Resumen general del sistema AUTOEXPERT</p>
    </section>

    <section class="stats-grid four">
      @for (card of stats; track card.title) {
        <article class="stat-card" [class]="'stat-card accent-' + card.color">
          <div>
            <span class="stat-label">{{ card.title }}</span>
            <strong class="stat-value">{{ card.value }}</strong>
            <small class="stat-note">{{ card.note }}</small>
          </div>
          <span class="stat-icon" [class]="'bg-' + card.color"><app-icon [name]="card.icon" /></span>
        </article>
      }
    </section>

    <section class="panel-grid two">
      <article class="panel-card">
        <h3>Diagnósticos por Día</h3>
        <div class="chart-box bars">
          <div class="bar" style="height: 42%"></div>
          <div class="bar" style="height: 66%"></div>
          <div class="bar" style="height: 50%"></div>
          <div class="bar" style="height: 84%"></div>
          <div class="bar" style="height: 58%"></div>
          <div class="bar" style="height: 24%"></div>
          <div class="bar" style="height: 14%"></div>
        </div>
      </article>

      <article class="panel-card">
        <h3>Distribución por Tipo de Falla</h3>
        <div class="pie-layout">
          <div class="pie-chart"></div>
          <div class="legend-list">
            <span class="legend blue">Eléctrico 35%</span>
            <span class="legend orange">Motor 30%</span>
            <span class="legend green">Frenos 20%</span>
            <span class="legend purple">Otros 15%</span>
          </div>
        </div>
      </article>
    </section>

    <article class="panel-card">
      <h3>Actividad Reciente</h3>
      @if (activity.length) {
        <div class="activity-list">
          @for (item of activity; track item.title) {
            <div class="activity-item" [class]="'tint-' + item.color">
              <span class="activity-icon" [class]="'bg-' + item.color"><app-icon [name]="item.icon" /></span>
              <div class="activity-copy">
                <strong>{{ item.title }}</strong>
                <span>{{ item.subtitle }}</span>
              </div>
              <small>{{ item.time }}</small>
            </div>
          }
        </div>
      } @else {
        <div class="empty-panel">No hay actividad reciente para mostrar.</div>
      }
    </article>
  `
})
export class AdminDashboardPageComponent {
  readonly stats = adminStats;
  readonly activity = adminActivity;
}

@Component({
  selector: 'app-admin-users-page',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section class="page-head page-head-actions">
      <div>
        <h2>Gestión de Usuarios</h2>
        <p>Administrar usuarios del sistema AUTOEXPERT</p>
      </div>
      <button class="primary-btn" type="button" (click)="showCreateUserModal = true">Crear Usuario</button>
    </section>

    <section class="user-card-grid">
      @if (users.length) {
        @for (user of users; track user.email) {
          <article class="user-card">
            <div class="user-card-top">
              <span class="user-avatar">{{ user.initial }}</span>
              <div>
                <h3>{{ user.name }}</h3>
                <p>{{ user.email }}</p>
              </div>
            </div>
            <span class="role-pill" [class.admin]="user.role === 'Administrador'">{{ user.roleLabel }}</span>
            <div class="user-card-actions">
              <button class="soft-btn"><app-icon name="edit" />Editar</button>
              <button class="soft-btn danger"><app-icon name="delete" /></button>
            </div>
          </article>
        }
      } @else {
        <article class="panel-card empty-grid-state">
          <h3>Sin usuarios registrados</h3>
          <p>Cuando el backend esté conectado, aquí aparecerán los usuarios creados.</p>
        </article>
      }
    </section>

    @if (showCreateUserModal) {
      <div class="modal-overlay" (click)="closeCreateUserModal()">
        <article class="panel-card modal-mock modal-medium" (click)="$event.stopPropagation()">
          <div class="modal-title-row">
            <h3>Crear Nuevo Usuario</h3>
            <button class="close-btn" type="button" (click)="closeCreateUserModal()">×</button>
          </div>
          <div class="form-grid one">
            <label><span>Nombre Completo *</span><input placeholder="Ej: Juan Pérez" /></label>
            <label><span>Correo Electrónico *</span><input placeholder="correo@ejemplo.com" /></label>
            <label><span>Contraseña *</span><input type="password" placeholder="Ingrese la contraseña" /></label>
            <label><span>Rol *</span><select class="native-select muted"><option>Técnico Mecánico</option><option>Administrador</option></select></label>
          </div>
          <div class="modal-actions">
            <button class="primary-btn wide">Crear Usuario</button>
            <button class="secondary-btn" type="button" (click)="closeCreateUserModal()">Cancelar</button>
          </div>
        </article>
      </div>
    }
  `
})
export class AdminUsersPageComponent {
  readonly users = adminUsers;
  showCreateUserModal = false;

  closeCreateUserModal(): void {
    this.showCreateUserModal = false;
  }
}

@Component({
  selector: 'app-admin-symptoms-page',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section class="page-head page-head-actions">
      <div>
        <h2>Gestión de Síntomas</h2>
        <p>Administrar síntomas para el sistema experto</p>
      </div>
      <button class="primary-btn">Crear Síntoma</button>
    </section>

    <div class="symptom-category-list">
      @for (category of categories; track category.name) {
        <article class="category-card">
          <div class="category-head"><app-icon name="symptoms" /><h3>{{ category.name }}</h3></div>
          <div class="symptom-chip-list symptom-grid">
            @for (symptom of category.symptoms; track symptom) {
              <div class="symptom-item stacked-card">
                <strong>{{ symptom }}</strong>
                <div class="symptom-actions">
                  <button class="soft-btn"><app-icon name="edit" />Editar</button>
                  <button class="soft-btn danger"><app-icon name="delete" /></button>
                </div>
              </div>
            }
          </div>
        </article>
      }
    </div>
  `
})
export class AdminSymptomsPageComponent {
  readonly categories = symptomCategories;
}

@Component({
  selector: 'app-admin-rules-page',
  standalone: true,
  template: `
    <section class="page-head page-head-actions">
      <div>
        <h2>Reglas del Sistema Experto</h2>
        <p>Configuración de lógica de diagnóstico basada en síntomas</p>
      </div>
      <button class="primary-btn">Crear Regla</button>
    </section>

    <div class="rules-grid">
      @if (rules.length) {
        @for (rule of rules; track rule.title) {
          <article class="panel-card">
            <div class="rule-head"><h3>{{ rule.title }}</h3><span class="priority-pill">{{ rule.priority }}</span></div>
            <div class="rule-block">
              <strong>SI (síntomas)</strong>
              <div class="chip-row">@for (item of rule.ifSymptoms; track item) {<span class="tag">{{ item }}</span>}</div>
            </div>
            <div class="rule-block"><strong>ENTONCES (falla)</strong><p>{{ rule.thenFault }}</p></div>
            <div class="rule-block"><strong>Recomendación</strong><p>{{ rule.recommendation }}</p></div>
          </article>
        }
      } @else {
        <article class="panel-card empty-grid-state">
          <h3>Sin reglas creadas</h3>
          <p>Las reglas del sistema experto se mostrarán aquí cuando estén disponibles.</p>
        </article>
      }

      <article class="panel-card modal-mock modal-large">
        <div class="modal-title-row">
          <h3>Crear Nueva Regla</h3>
          <button class="close-btn" type="button">×</button>
        </div>
        <label>SI (Síntomas) *</label>
        <div class="input-frame">Seleccione los síntomas que activarán esta regla de diagnóstico.</div>
        <div class="check-grid tall">
          <label><input type="checkbox" /> Motor no enciende</label>
          <label><input type="checkbox" /> Humo blanco del escape</label>
          <label><input type="checkbox" /> Ruido al frenar</label>
          <label><input type="checkbox" /> Vibración al acelerar</label>
          <label><input type="checkbox" /> Pérdida de potencia</label>
          <label><input type="checkbox" /> Consumo excesivo de combustible</label>
          <label><input type="checkbox" /> Temperatura alta del motor</label>
          <label><input type="checkbox" /> Luces del tablero encendidas</label>
        </div>
        <label>ENTONCES (Falla) *</label>
        <div class="input-frame">Batería descargada</div>
        <div class="form-row three">
          <div class="input-frame">Prioridad alta</div>
          <div class="input-frame">Recomendación técnica</div>
          <button class="primary-btn full">Guardar regla</button>
        </div>
      </article>
    </div>
  `
})
export class AdminRulesPageComponent {
  readonly rules = adminRules;
}

@Component({
  selector: 'app-admin-stats-page',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section class="page-head">
      <h2>Estadísticas del Sistema</h2>
      <p>Indicadores globales del rendimiento del sistema experto</p>
    </section>

    <section class="stats-highlight-grid">
      <article class="highlight-card blue">
        <span class="highlight-icon"><app-icon name="stats" /></span>
        <strong>0</strong>
        <span>Total Diagnósticos</span>
      </article>
      <article class="highlight-card orange">
        <span class="highlight-icon"><app-icon name="diagnosis" /></span>
        <strong>0%</strong>
        <span>Confianza Promedio</span>
      </article>
      <article class="highlight-card green">
        <span class="highlight-icon"><app-icon name="vehicle" /></span>
        <strong>0</strong>
        <span>Vehículos Atendidos</span>
      </article>
      <article class="highlight-card purple">
        <span class="highlight-icon"><app-icon name="users" /></span>
        <strong>0</strong>
        <span>Técnicos Activos</span>
      </article>
    </section>

    <section class="panel-grid two">
      <article class="panel-card">
        <h3>Tendencia Mensual de Diagnósticos</h3>
        <div class="line-chart">
          <div class="line-point" style="left: 6%; top: 62%"></div>
          <div class="line-point" style="left: 24%; top: 42%"></div>
          <div class="line-point" style="left: 42%; top: 54%"></div>
          <div class="line-point" style="left: 60%; top: 28%"></div>
          <div class="line-point" style="left: 78%; top: 18%"></div>
          <div class="line-point" style="left: 92%; top: 8%"></div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="line-svg"><polyline points="6,62 24,42 42,54 60,28 78,18 92,8" /></svg>
        </div>
      </article>

      <article class="panel-card">
        <h3>Distribución de Nivel de Confianza</h3>
        <div class="pie-layout">
          <div class="pie-chart confidence"></div>
          <div class="legend-list">
            <span class="legend green">90-100%: 45%</span>
            <span class="legend blue">80-89%: 30%</span>
            <span class="legend amber">70-79%: 18%</span>
            <span class="legend red">&lt; 70%: 7%</span>
          </div>
        </div>
      </article>
    </section>

    <article class="panel-card">
      <h3>Métricas de Rendimiento</h3>
      <div class="metrics-grid">
        <div class="metric-tile soft-blue"><strong>92%</strong><span>Precisión promedio</span></div>
        <div class="metric-tile soft-orange"><strong>4.8 min</strong><span>Tiempo por diagnóstico</span></div>
        <div class="metric-tile soft-green"><strong>85%</strong><span>Reglas utilizadas</span></div>
      </div>
    </article>
  `
})
export class AdminStatsPageComponent {}
