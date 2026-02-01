import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Activity } from 'lucide-react';
import { HealthStatus, VehicleSystem } from '../types';

interface HealthCardProps {
  system: VehicleSystem;
}

const HealthCard: React.FC<HealthCardProps> = ({ system }) => {
  const getStatusConfig = (status: HealthStatus) => {
    switch (status) {
      case HealthStatus.GOOD:
        return {
          icon: <CheckCircle className="w-6 h-6 text-operational-500" />,
          bgColor: 'bg-operational-50',
          borderColor: 'border-operational-200',
          textColor: 'text-operational-700',
          label: 'Óptimo'
        };
      case HealthStatus.WARNING:
        return {
          icon: <AlertTriangle className="w-6 h-6 text-attention-500" />,
          bgColor: 'bg-attention-50',
          borderColor: 'border-attention-200',
          textColor: 'text-attention-700',
          label: 'Atención'
        };
      case HealthStatus.CRITICAL:
        return {
          icon: <XCircle className="w-6 h-6 text-critical-500" />,
          bgColor: 'bg-critical-50',
          borderColor: 'border-critical-200',
          textColor: 'text-critical-700',
          label: 'Crítico'
        };
      default:
        return {
            icon: <Activity className="w-6 h-6 text-industrial-400" />,
            bgColor: 'bg-industrial-50',
            borderColor: 'border-industrial-200',
            textColor: 'text-industrial-600',
            label: 'Desconocido'
        };
    }
  };

  const config = getStatusConfig(system.status);

  return (
    <div className={`p-4 rounded-xl border ${config.borderColor} ${config.bgColor} transition-all hover:shadow-md`}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-industrial-800">{system.name}</h4>
        {config.icon}
      </div>
      <div className={`text-sm font-bold ${config.textColor} mb-1 uppercase tracking-wide text-xs`}>
        {config.label}
      </div>
      <p className="text-sm text-industrial-600 leading-relaxed">
        {system.details}
      </p>
    </div>
  );
};

export default HealthCard;