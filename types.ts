export enum VehicleStatus {
  IN_DIAGNOSTICS = 'Diagnóstico en Curso',
  WAITING_APPROVAL = 'Pendiente Aprobación',
  IN_REPAIR = 'En Reparación',
  WAITING_PARTS = 'Espera de Repuestos',
  QUALITY_CHECK = 'Control de Calidad',
  READY = 'Unidad Disponible',
}

export enum HealthStatus {
  GOOD = 'good',
  WARNING = 'warning',
  CRITICAL = 'critical',
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export interface VehicleSystem {
  name: string;
  status: HealthStatus;
  details: string;
}

export interface RepairRecord {
  id: string;
  date: string;
  type: 'Preventivo' | 'Correctivo' | 'Incidente';
  description: string;
  cost: number;
  mileageAtTime: number;
  mechanic: string;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  image: string;
  status: VehicleStatus;
  priority: Priority;
  health: HealthStatus; // Overall health summary
  progress: number; // 0-100
  systems: VehicleSystem[];
  history: RepairRecord[]; // NEW: History log
  estimatedCompletion: string;
  costEstimate: number;
  lastMaintenance?: string;
  nextMaintenanceDate: string; // ISO Date YYYY-MM-DD
  mileage: number; // Current KM
  nextServiceMileage: number; // KM for next service
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}