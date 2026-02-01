import React from 'react';
import { Vehicle, HealthStatus, VehicleStatus } from '../types';
import StatusBadge from './StatusBadge';
import SeverityIndicator from './SeverityIndicator';
import { CalendarDays, AlertCircle } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onClick: (vehicle: Vehicle) => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onClick }) => {
  
  // Determine border strip color based on STATUS and HEALTH
  // Priority: Critical -> Blocked -> Warning -> Operational
  const getStripColor = () => {
    if (vehicle.health === HealthStatus.CRITICAL) return 'bg-critical-500';
    if (vehicle.status === VehicleStatus.WAITING_PARTS) return 'bg-blocked-500'; // Semantic: Blocked
    if (vehicle.health === HealthStatus.WARNING || vehicle.status === VehicleStatus.WAITING_APPROVAL) return 'bg-attention-500';
    if (vehicle.status === VehicleStatus.READY || vehicle.health === HealthStatus.GOOD) return 'bg-operational-500';
    
    return 'bg-brand-500'; // Default / In Progress
  };

  const stripColor = getStripColor();

  return (
    <div 
      onClick={() => onClick(vehicle)}
      className="group relative bg-white rounded-xl shadow-sm border border-industrial-200 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl hover:border-brand-300 cursor-pointer overflow-hidden flex flex-col sm:flex-row h-full sm:h-auto animate-slide-up"
    >
      {/* Visual Status Strip - Immediate recognition (< 1s) */}
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors duration-500 ease-in-out ${stripColor}`} />

      <div className="flex flex-col sm:flex-row w-full pl-3"> {/* Added padding-left for strip */}
        
        {/* Image Section */}
        <div className="relative w-full sm:w-40 h-32 sm:h-auto shrink-0 bg-industrial-100 overflow-hidden">
           <img 
            src={vehicle.image} 
            alt={vehicle.model} 
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          {/* Mobile Status Badge Overlay */}
          <div className="absolute top-2 left-2 sm:hidden">
            <StatusBadge status={vehicle.status} size="sm" />
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-4 flex flex-col justify-between gap-3">
          
          {/* Header: Identity & Priority */}
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg text-industrial-900 leading-tight group-hover:text-brand-600 transition-colors duration-300">
                {vehicle.make} {vehicle.model}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-mono text-industrial-500 bg-industrial-100 px-1.5 py-0.5 rounded">
                  {vehicle.plate}
                </span>
                <span className="text-xs text-industrial-400">| Año {vehicle.year}</span>
              </div>
            </div>
            <div className="hidden sm:block">
               <SeverityIndicator priority={vehicle.priority} />
            </div>
          </div>

          {/* Body: Status & Alerts */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden sm:block transition-all duration-300 transform origin-left group-hover:scale-105">
              <StatusBadge status={vehicle.status} size="sm" />
            </div>
            
            {/* Contextual Alert (Only shows if Critical/Warning) */}
            {vehicle.health !== HealthStatus.GOOD && (
              <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded border text-xs font-medium animate-fade-in ${
                vehicle.health === HealthStatus.CRITICAL 
                  ? 'bg-critical-50 border-critical-100 text-critical-700 animate-pulse-slow'
                  : 'bg-attention-50 border-attention-100 text-attention-700'
              }`}>
                <AlertCircle className="w-3 h-3" />
                <span>{vehicle.health === HealthStatus.CRITICAL ? 'Falla Crítica' : 'Atención Requerida'}</span>
              </div>
            )}
             {/* Maintenance Alert (Mock logic) */}
            {vehicle.lastMaintenance === 'Vencido' && (
               <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-attention-50 border border-attention-100 text-attention-700 text-xs font-medium">
                <CalendarDays className="w-3 h-3" />
                <span>Mantenimiento Vencido</span>
              </div>
            )}
          </div>

          {/* Footer: Progress & Estimates */}
          <div className="flex items-center gap-4 pt-2 border-t border-industrial-50 mt-1">
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-industrial-500 font-medium">Avance Técnico</span>
                <span className="text-industrial-900 font-bold">{vehicle.progress}%</span>
              </div>
              <div className="w-full bg-industrial-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden ${
                    vehicle.health === HealthStatus.CRITICAL ? 'bg-critical-500' : 
                    vehicle.status === VehicleStatus.READY ? 'bg-operational-500' :
                    'bg-brand-500'
                  }`} 
                  style={{ width: `${vehicle.progress}%` }}
                >
                  {/* Subtle Shimmer Overlay for active jobs */}
                  {vehicle.status !== VehicleStatus.READY && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full -translate-x-full animate-[shimmer_2s_infinite]"></div>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right border-l border-industrial-100 pl-4 min-w-[80px]">
              <span className="text-[10px] text-industrial-400 uppercase tracking-wide block">Est. Entrega</span>
              <span className="text-sm font-semibold text-industrial-700">{vehicle.estimatedCompletion}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VehicleCard;