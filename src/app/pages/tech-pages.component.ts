import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { historyRows, recentTechDiagnostics, symptomGroups, techStats, vehicles } from '../mock-data';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-tech-dashboard-page',
  standalone: true,
  imports: [IconComponent, RouterLink],
  template: `
    <div class="page-stack">
      <section class="page-head">
        <h2>Dashboard del Técnico</h2>
        <p>Resumen de actividades y diagnósticos</p>
      </section>

      <section class="stats-grid three tech-stats-grid">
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

      <article class="panel-card tech-recent-panel">
        <div class="section-title">
          <h3>Diagnósticos Recientes</h3>
          <a routerLink="/tecnico/historial" class="inline-link">Ver todos →</a>
        </div>
        @if (diagnostics.length) {
          <div class="diagnosis-list">
            @for (item of diagnostics; track item.plate) {
              <div class="diagnosis-row">
                <span class="vehicle-avatar"><app-icon name="vehicle" /></span>
                <div class="diagnosis-vehicle"><strong>{{ item.vehicle }}</strong><span>Placa: {{ item.plate }}</span></div>
                <div class="diagnosis-fault"><strong>{{ item.fault }}</strong><span>{{ item.date }}</span></div>
                <span class="status-pill ok">{{ item.confidence }}</span>
              </div>
            }
          </div>
        } @else {
          <div class="empty-panel recent-empty">No hay diagnósticos recientes para mostrar.</div>
        }
      </article>

      <section class="cta-grid tech-cta-grid">
        <a routerLink="/tecnico/vehiculos" class="cta-card blue">
          <div>
            <strong>Gestionar Vehículos</strong>
            <span>Registrar y administrar vehículos del taller</span>
          </div>
          <app-icon name="vehicle" />
        </a>
        <a routerLink="/tecnico/diagnostico" class="cta-card orange">
          <div>
            <strong>Nuevo Diagnóstico</strong>
            <span>Realizar diagnóstico de un vehículo</span>
          </div>
          <app-icon name="diagnosis" />
        </a>
      </section>
    </div>
  `
})
export class TechDashboardPageComponent {
  readonly stats = techStats;
  readonly diagnostics = recentTechDiagnostics;
}

@Component({
  selector: 'app-vehicles-page',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section class="page-head page-head-actions">
      <div>
        <h2>Vehículos</h2>
        <p>Gestión de vehículos registrados</p>
      </div>
      <button class="primary-btn" type="button" (click)="showCreateVehicleModal = true">Registrar Vehículo</button>
    </section>

    <article class="panel-card">
      @if (rows.length) {
        <table class="data-table vehicles-table">
          <thead>
            <tr>
              <th>Placa</th>
              <th>Marca</th>
              <th>Modelo</th>
              <th>Año</th>
              <th>Motor</th>
              <th>Kilometraje</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            @for (vehicle of rows; track vehicle.plate) {
              <tr>
                <td class="plate-cell"><span class="table-car-icon"><app-icon name="vehicle" /></span><strong>{{ vehicle.plate }}</strong></td>
                <td>{{ vehicle.brand }}</td>
                <td>{{ vehicle.model }}</td>
                <td>{{ vehicle.year }}</td>
                <td>{{ vehicle.engine }}</td>
                <td>{{ vehicle.mileage }}</td>
                <td class="actions-cell">
                  <button class="icon-btn"><app-icon name="edit" /></button>
                  <button class="icon-btn danger"><app-icon name="delete" /></button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      } @else {
        <div class="empty-panel">No hay vehículos registrados todavía.</div>
      }
    </article>

    @if (showCreateVehicleModal) {
      <div class="modal-overlay" (click)="closeCreateVehicleModal()">
        <article class="panel-card modal-mock modal-medium" (click)="$event.stopPropagation()">
          <div class="modal-title-row">
            <h3>Registrar Nuevo Vehículo</h3>
            <button class="close-btn" type="button" (click)="closeCreateVehicleModal()">×</button>
          </div>
          <div class="form-grid two">
            <label><span>Placa *</span><input placeholder="ABC-123" /></label>
            <label><span>Marca *</span><input placeholder="Toyota" /></label>
            <label><span>Modelo *</span><input placeholder="Corolla" /></label>
            <label><span>Año *</span><input placeholder="2026" /></label>
            <label><span>Tipo de Motor *</span><input placeholder="Gasolina 1.8L" /></label>
            <label><span>Kilometraje *</span><input placeholder="0" /></label>
          </div>
          <div class="modal-actions">
            <button class="primary-btn wide">Registrar Vehículo</button>
            <button class="secondary-btn" type="button" (click)="closeCreateVehicleModal()">Cancelar</button>
          </div>
        </article>
      </div>
    }
  `
})
export class VehiclesPageComponent {
  readonly rows = vehicles;
  showCreateVehicleModal = false;

  closeCreateVehicleModal(): void {
    this.showCreateVehicleModal = false;
  }
}

@Component({
  selector: 'app-diagnosis-page',
  standalone: true,
  imports: [IconComponent, FormsModule],
  template: `
    <section class="page-head">
      <h2>Diagnóstico de Vehículo</h2>
      <p>Sistema experto de diagnóstico automotriz</p>
    </section>

    <section class="panel-grid two diagnosis-layout">
      <div class="stacked">
        <article class="panel-card">
          <div class="section-title left"><h3><app-icon name="vehicle" />Seleccionar Vehículo</h3></div>
          <select class="native-select" [(ngModel)]="selectedVehicle">
            <option value="">-- Seleccione un vehículo --</option>
          </select>
        </article>

        <article class="panel-card">
          <div class="section-title left"><h3><app-icon name="diagnosis" />Síntomas Detectados</h3></div>
          @for (group of groups; track group.category) {
            <div class="symptom-group">
              <strong>{{ group.category }}</strong>
              <div class="checkbox-list">
                @for (item of group.items; track item) {
                  <label class="checkbox-item"><input type="checkbox" />{{ item }}</label>
                }
              </div>
            </div>
          }
          <button class="primary-btn wide soft-orange-btn" (click)="showResult = true">Ejecutar Diagnóstico</button>
        </article>
      </div>

      <article class="panel-card result-card">
        @if (!showResult) {
          <div class="empty-state">
            <span class="result-icon"><app-icon name="diagnosis" /></span>
            <h3>Esperando Diagnóstico</h3>
            <p>Seleccione un vehículo y los síntomas para ejecutar el diagnóstico</p>
          </div>
        } @else {
          <div class="result-box">
            <div class="result-header">
              <h4>Resultado de Diagnóstico</h4>
              <span class="status-pill ok">95% confianza</span>
            </div>
            <p><strong>Falla probable:</strong> Batería descargada o alternador defectuoso</p>
            <p><strong>Explicación:</strong> El sistema identifica un patrón de arranque deficiente y pérdida de carga eléctrica.</p>
            <p><strong>Recomendaciones:</strong> Revisar batería, alternador, terminales y realizar prueba de carga.</p>
            <button class="primary-btn wide">Guardar diagnóstico</button>
          </div>
        }
      </article>
    </section>
  `
})
export class DiagnosisPageComponent {
  readonly groups = symptomGroups;
  selectedVehicle = '';
  showResult = false;
}

@Component({
  selector: 'app-history-page',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section class="page-head">
      <h2>Historial de Diagnósticos</h2>
      <p>Registro completo de diagnósticos realizados</p>
    </section>

    <article class="panel-card">
      @if (rows.length) {
        <table class="data-table history-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Vehículo</th>
              <th>Falla Detectada</th>
              <th>Técnico</th>
              <th>Confianza</th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row.plate) {
              <tr>
                <td><span class="date-cell"><app-icon name="calendar" />{{ row.date }}</span></td>
                <td><div class="vehicle-cell"><span class="vehicle-avatar"><app-icon name="vehicle" /></span><div><strong>{{ row.vehicle }}</strong><span>{{ row.plate }}</span></div></div></td>
                <td>{{ row.fault }}</td>
                <td><span class="date-cell"><app-icon name="user-card" />{{ row.technician }}</span></td>
                <td><span class="status-pill ok">{{ row.confidence }}</span></td>
              </tr>
            }
          </tbody>
        </table>
      } @else {
        <div class="empty-panel">No hay diagnósticos guardados en el historial.</div>
      }
    </article>
  `
})
export class HistoryPageComponent {
  readonly rows = historyRows;
}
