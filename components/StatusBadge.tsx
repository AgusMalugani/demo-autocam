import React from 'react';
import { VehicleStatus, HealthStatus } from '../types';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Clock, 
  Wrench, 
  Search, 
  Package, 
  ClipboardCheck,
  PauseCircle
} from 'lucide-react';

interface StatusBadgeProps {
  status: VehicleStatus | HealthStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', showLabel = true }) => {
  
  const getConfig = (s: string) => {
    switch (s) {
      // Vehicle Statuses
      case VehicleStatus.READY:
        return { bg: 'bg-operational-100', text: 'text-operational-800', border: 'border-operational-200', icon: CheckCircle2 };
      
      case VehicleStatus.IN_REPAIR:
        return { bg: 'bg-brand-100', text: 'text-brand-800', border: 'border-brand-200', icon: Wrench };
      
      case VehicleStatus.IN_DIAGNOSTICS:
        return { bg: 'bg-brand-50', text: 'text-brand-700', border: 'border-brand-200', icon: Search };
      
      case VehicleStatus.WAITING_APPROVAL:
        return { bg: 'bg-attention-100', text: 'text-attention-800', border: 'border-attention-200', icon: AlertTriangle };
      
      case VehicleStatus.WAITING_PARTS:
        return { bg: 'bg-blocked-100', text: 'text-blocked-800', border: 'border-blocked-200', icon: Package };
      
      case VehicleStatus.QUALITY_CHECK:
        return { bg: 'bg-brand-100', text: 'text-brand-800', border: 'border-brand-200', icon: ClipboardCheck };
      
      // Health Statuses
      case HealthStatus.GOOD:
        return { bg: 'bg-operational-100', text: 'text-operational-800', border: 'border-operational-200', icon: CheckCircle2, label: 'Condición Óptima' };
      
      case HealthStatus.WARNING:
        return { bg: 'bg-attention-100', text: 'text-attention-800', border: 'border-attention-200', icon: AlertTriangle, label: 'Requiere Revisión' };
      
      case HealthStatus.CRITICAL:
        return { bg: 'bg-critical-100', text: 'text-critical-800', border: 'border-critical-200', icon: XCircle, label: 'Falla Crítica' };
      
      default:
        return { bg: 'bg-industrial-100', text: 'text-industrial-700', border: 'border-industrial-200', icon: Clock };
    }
  };

  const config = getConfig(status);
  const Icon = config.icon;
  const label = 'label' in config ? config.label : status;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className={`inline-flex items-center rounded-full border font-bold tracking-tight ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}`}>
      <Icon className={iconSizes[size]} />
      {showLabel && <span>{label}</span>}
    </div>
  );
};

export default StatusBadge;