export interface NavItem {
  label: string;
  icon: string;
  route: string;
}

export const adminNav: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', route: '/admin/dashboard' },
  { label: 'Usuarios', icon: 'users', route: '/admin/usuarios' },
  { label: 'Síntomas', icon: 'symptoms', route: '/admin/sintomas' },
  { label: 'Reglas', icon: 'rules', route: '/admin/reglas' },
  { label: 'Estadísticas', icon: 'stats', route: '/admin/estadisticas' }
];

export const techNav: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', route: '/tecnico/dashboard' },
  { label: 'Vehículos', icon: 'vehicle', route: '/tecnico/vehiculos' },
  { label: 'Diagnóstico', icon: 'diagnosis', route: '/tecnico/diagnostico' },
  { label: 'Historial', icon: 'history', route: '/tecnico/historial' }
];

export const adminStats = [
  { title: 'Diagnósticos Totales', value: '0', note: 'Sin registros', color: 'blue', icon: 'diagnosis' },
  { title: 'Usuarios Registrados', value: '0', note: 'Sin usuarios cargados', color: 'orange', icon: 'users' },
  { title: 'Reglas del Sistema', value: '0', note: 'Sin reglas activas', color: 'green', icon: 'rules' },
  { title: 'Síntomas Registrados', value: '0', note: 'Sin datos registrados', color: 'purple', icon: 'symptoms' }
];

export const techStats = [
  { title: 'Diagnósticos Realizados', value: '0', note: 'Sin diagnósticos', color: 'blue', icon: 'diagnosis' },
  { title: 'Vehículos Registrados', value: '0', note: 'Sin vehículos', color: 'orange', icon: 'vehicle' },
  { title: 'Tasa de Éxito', value: '0%', note: 'Sin información', color: 'purple', icon: 'history' }
];

export const recentTechDiagnostics: Array<{ vehicle: string; plate: string; fault: string; date: string; confidence: string }> = [];

export const historyRows: Array<{ date: string; vehicle: string; plate: string; fault: string; technician: string; confidence: string }> = [];

export const vehicles: Array<{ plate: string; brand: string; model: string; year: string; engine: string; mileage: string }> = [];

export const symptomGroups = [
  { category: 'Motor', items: ['Motor no enciende', 'Vibración al acelerar', 'Pérdida de potencia', 'Dificultad para arrancar', 'Fugas de aceite'] },
  { category: 'Escape', items: ['Humo blanco del escape'] },
  { category: 'Frenos', items: ['Ruido al frenar'] },
  { category: 'Combustible', items: ['Consumo excesivo de combustible'] },
  { category: 'Refrigeración', items: ['Temperatura alta del motor'] },
  { category: 'Eléctrico', items: ['Luces del tablero encendidas'] }
];

export const adminUsers: Array<{ name: string; email: string; role: string; status: string; initial: string; roleLabel: string }> = [];

export const symptomCategories = [
  { name: 'Motor', symptoms: ['Motor no enciende', 'Vibración al acelerar', 'Pérdida de potencia', 'Dificultad para arrancar', 'Fugas de aceite'] },
  { name: 'Escape', symptoms: ['Humo blanco del escape'] },
  { name: 'Frenos', symptoms: ['Ruido al frenar'] },
  { name: 'Combustible', symptoms: ['Consumo excesivo de combustible'] }
];

export const adminRules: Array<{ title: string; ifSymptoms: string[]; thenFault: string; priority: string; recommendation: string }> = [];

export const adminActivity: Array<{ title: string; subtitle: string; time: string; color: string; icon: string }> = [];
