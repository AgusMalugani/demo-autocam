import React, { useState, useMemo } from 'react';
import { Vehicle, VehicleStatus, Priority, HealthStatus } from '../types';
import StatusBadge from './StatusBadge';
import SeverityIndicator from './SeverityIndicator';
import { 
  AlertOctagon, 
  Clock, 
  CheckCircle2, 
  Camera, 
  ArrowLeft, 
  Save, 
  Wrench, 
  PauseCircle,
  PlayCircle,
  FileText,
  Check
} from 'lucide-react';

interface WorkshopDashboardProps {
  vehicles: Vehicle[];
  onUpdateVehicle?: (updatedVehicle: Vehicle) => void;
}

const WorkshopDashboard: React.FC<WorkshopDashboardProps> = ({ vehicles }) => {
  const [selectedJob, setSelectedJob] = useState<Vehicle | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'urgent' | 'active' | 'blocked' | 'done'>('active');
  const [isSimulatingSave, setIsSimulatingSave] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // --- Logic: Sorting and Filtering ---
  const sortedVehicles = useMemo(() => {
    // Sort by Priority (Urgent first) then by Status
    return [...vehicles].sort((a, b) => {
      const priorityOrder = { [Priority.URGENT]: 4, [Priority.HIGH]: 3, [Priority.MEDIUM]: 2, [Priority.LOW]: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    if (activeFilter === 'all') return sortedVehicles;
    
    return sortedVehicles.filter(v => {
      if (activeFilter === 'urgent') return v.priority === Priority.URGENT || v.priority === Priority.HIGH;
      if (activeFilter === 'active') return [VehicleStatus.IN_REPAIR, VehicleStatus.IN_DIAGNOSTICS].includes(v.status);
      if (activeFilter === 'blocked') return [VehicleStatus.WAITING_PARTS, VehicleStatus.WAITING_APPROVAL].includes(v.status);
      if (activeFilter === 'done') return [VehicleStatus.READY, VehicleStatus.QUALITY_CHECK].includes(v.status);
      return true;
    });
  }, [sortedVehicles, activeFilter]);

  const stats = {
    urgent: vehicles.filter(v => v.priority === Priority.URGENT).length,
    inProgress: vehicles.filter(v => v.status === VehicleStatus.IN_REPAIR).length,
  };

  // --- Simulation Helpers ---
  const handleSave = () => {
    setIsSimulatingSave(true);
    setTimeout(() => {
      setIsSimulatingSave(false);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setSelectedJob(null); // Go back to list
      }, 1000);
    }, 1500);
  };

  // --- VIEW: JOB DETAIL (FOCUS MODE) ---
  if (selectedJob) {
    return (
      <div className="absolute inset-0 bg-white z-50 flex flex-col animate-fade-in">
        {/* Detail Header */}
        <div className="bg-industrial-900 text-white p-4 flex items-center justify-between shrink-0">
          <button 
            onClick={() => setSelectedJob(null)}
            className="p-2 -ml-2 hover:bg-industrial-800 rounded-lg transition-colors flex items-center gap-2 text-lg font-medium"
          >
            <ArrowLeft className="w-6 h-6" />
            Volver
          </button>
          <div className="text-right">
             <div className="text-xs text-industrial-400 uppercase tracking-wider">Orden de Trabajo</div>
             <div className="font-mono font-bold text-xl">{selectedJob.plate}</div>
          </div>
        </div>

        {/* Detail Body */}
        <div className="flex-1 overflow-y-auto bg-industrial-50 p-4 space-y-6">
          
          {/* Main Info Card */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-industrial-200 animate-slide-up">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-industrial-900">{selectedJob.make} {selectedJob.model}</h2>
                <div className="flex items-center gap-2 mt-2">
                   <StatusBadge status={selectedJob.status} size="lg" />
                   <SeverityIndicator priority={selectedJob.priority} />
                </div>
              </div>
              <div className="w-16 h-16 rounded-lg bg-industrial-100 overflow-hidden shadow-inner">
                <img src={selectedJob.image} className="w-full h-full object-cover" alt="" />
              </div>
            </div>

            <div className="space-y-3 mt-6">
               <label className="block text-sm font-bold text-industrial-700 uppercase">Diagnóstico / Tarea</label>
               <div className="p-4 bg-industrial-50 rounded-xl border border-industrial-200 text-industrial-800 leading-relaxed">
                 {selectedJob.systems.find(s => s.status !== HealthStatus.GOOD)?.details || "Mantenimiento general programado."}
               </div>
            </div>
          </div>

          {/* Action Area: Big Buttons for Mechanics */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="font-bold text-industrial-900 ml-1">Registro de Evidencia</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center gap-3 p-6 bg-white border-2 border-industrial-200 rounded-2xl active:scale-95 transition-all hover:border-brand-500 hover:text-brand-600 hover:shadow-md group">
                <Camera className="w-10 h-10 text-industrial-400 group-hover:text-brand-500 transition-colors" />
                <span className="font-bold text-industrial-700">Captura de Imagen</span>
              </button>
              
               <button className="flex flex-col items-center justify-center gap-3 p-6 bg-white border-2 border-industrial-200 rounded-2xl active:scale-95 transition-all hover:border-brand-500 hover:text-brand-600 hover:shadow-md group">
                <FileText className="w-10 h-10 text-industrial-400 group-hover:text-brand-500 transition-colors" />
                <span className="font-bold text-industrial-700">Bitácora de Voz</span>
              </button>
            </div>
          </div>

          {/* State Changes */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-bold text-industrial-900 ml-1">Actualizar Estado de Orden</h3>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-industrial-200 space-y-3">
               
               <label className="flex items-center gap-4 p-4 border border-industrial-200 rounded-xl cursor-pointer hover:bg-brand-50 hover:border-brand-200 transition-all duration-300 has-[:checked]:bg-brand-50 has-[:checked]:border-brand-500 has-[:checked]:ring-1 has-[:checked]:ring-brand-500 has-[:checked]:shadow-md">
                 <input type="radio" name="status" className="w-6 h-6 text-brand-600 focus:ring-brand-500 accent-brand-600" defaultChecked={selectedJob.status === VehicleStatus.IN_REPAIR} />
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-brand-100 rounded-full text-brand-600"><PlayCircle className="w-6 h-6" /></div>
                    <span className="font-bold text-lg text-industrial-800">En Reparación</span>
                 </div>
               </label>

               <label className="flex items-center gap-4 p-4 border border-industrial-200 rounded-xl cursor-pointer hover:bg-blocked-50 hover:border-blocked-200 transition-all duration-300 has-[:checked]:bg-blocked-50 has-[:checked]:border-blocked-500 has-[:checked]:ring-1 has-[:checked]:ring-blocked-500 has-[:checked]:shadow-md">
                 <input type="radio" name="status" className="w-6 h-6 text-blocked-600 focus:ring-blocked-500 accent-blocked-600" defaultChecked={selectedJob.status === VehicleStatus.WAITING_PARTS} />
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blocked-100 rounded-full text-blocked-600"><PauseCircle className="w-6 h-6" /></div>
                    <span className="font-bold text-lg text-industrial-800">En Espera de Repuestos</span>
                 </div>
               </label>

               <label className="flex items-center gap-4 p-4 border border-industrial-200 rounded-xl cursor-pointer hover:bg-operational-50 hover:border-operational-200 transition-all duration-300 has-[:checked]:bg-operational-50 has-[:checked]:border-operational-500 has-[:checked]:ring-1 has-[:checked]:ring-operational-500 has-[:checked]:shadow-md group">
                 <input type="radio" name="status" className="w-6 h-6 text-operational-600 focus:ring-operational-500 accent-operational-600 peer" defaultChecked={selectedJob.status === VehicleStatus.READY} />
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-operational-100 rounded-full text-operational-600 group-has-[:checked]:bg-operational-500 group-has-[:checked]:text-white transition-colors duration-300">
                      {/* Check icon animates when selected */}
                      <CheckCircle2 className="w-6 h-6 group-has-[:checked]:animate-pop" />
                    </div>
                    <span className="font-bold text-lg text-industrial-800">Servicio Completado</span>
                 </div>
               </label>

            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-industrial-200 shrink-0 safe-area-bottom">
          <button 
            onClick={handleSave}
            disabled={isSimulatingSave || saveSuccess}
            className={`w-full font-bold text-xl py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 ${
              saveSuccess 
                ? 'bg-operational-500 text-white' 
                : 'bg-industrial-900 text-white hover:bg-black'
            }`}
          >
            {isSimulatingSave ? (
              <span className="flex items-center gap-2">Sincronizando...</span>
            ) : saveSuccess ? (
              <><Check className="w-6 h-6 animate-pop" /> ¡Confirmado!</>
            ) : (
              <><Save className="w-6 h-6" /> Confirmar Estado</>
            )}
          </button>
        </div>
      </div>
    );
  }

  // --- VIEW: DASHBOARD LIST ---
  return (
    <div className="flex flex-col h-full bg-industrial-100 overflow-hidden relative">
      
      {/* 1. Operational Header (Fixed) */}
      <div className="bg-industrial-900 text-white p-6 pt-8 pb-10 rounded-b-3xl shadow-lg z-20 shrink-0">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Órdenes de Trabajo</h1>
            <p className="text-industrial-400 text-sm">Taller Central • Turno Mañana</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-industrial-800 flex items-center justify-center border border-industrial-700 font-bold text-brand-400">
            JM
          </div>
        </div>
        
        {/* Urgency Indicators */}
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-critical-500/20 border border-critical-500/30 px-3 py-1.5 rounded-lg">
            <AlertOctagon className="w-5 h-5 text-critical-500" />
            <span className="font-bold text-critical-400">{stats.urgent} Urgentes</span>
          </div>
          <div className="flex items-center gap-2 bg-industrial-800 border border-industrial-700 px-3 py-1.5 rounded-lg">
            <Wrench className="w-5 h-5 text-brand-400" />
            <span className="font-medium text-industrial-300">{stats.inProgress} En Proceso</span>
          </div>
        </div>
      </div>

      {/* 2. Quick Filters (Fixed/Overlapping) */}
      <div className="relative z-20 -mt-6 px-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x shrink-0">
        {[
          { id: 'active', label: 'En Proceso', icon: PlayCircle, activeColor: 'bg-brand-600', borderColor: 'border-brand-700' },
          { id: 'urgent', label: 'Alta Prioridad', icon: AlertOctagon, activeColor: 'bg-critical-600', borderColor: 'border-critical-700' },
          { id: 'blocked', label: 'Bloqueados', icon: PauseCircle, activeColor: 'bg-blocked-600', borderColor: 'border-blocked-700' },
          { id: 'done', label: 'Finalizados', icon: CheckCircle2, activeColor: 'bg-operational-600', borderColor: 'border-operational-700' },
          { id: 'all', label: 'Total', icon: FileText, activeColor: 'bg-industrial-700', borderColor: 'border-industrial-800' },
        ].map((filter) => {
           const Icon = filter.icon;
           const isActive = activeFilter === filter.id;
           return (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as any)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold whitespace-nowrap shadow-sm border transition-all duration-300 snap-start active:scale-95 ${
                isActive 
                  ? `${filter.activeColor} text-white ${filter.borderColor} shadow-lg scale-105` 
                  : 'bg-white text-industrial-600 border-industrial-200 hover:border-industrial-300'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-industrial-400'}`} />
              {filter.label}
            </button>
           );
        })}
      </div>

      {/* 3. Main List (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pt-2">
        {filteredVehicles.length === 0 ? (
           <div className="flex flex-col items-center justify-center py-20 text-industrial-400 animate-fade-in">
             <CheckCircle2 className="w-16 h-16 mb-4 opacity-20" />
             <p className="font-medium">No hay órdenes disponibles en esta vista</p>
           </div>
        ) : (
          filteredVehicles.map((vehicle, idx) => {
             // Define border strip color per priority/status in workshop view
             let stripColor = 'bg-industrial-300';
             if (vehicle.priority === Priority.URGENT) stripColor = 'bg-critical-500';
             else if (vehicle.status === VehicleStatus.WAITING_PARTS) stripColor = 'bg-blocked-500';
             else if (vehicle.status === VehicleStatus.READY) stripColor = 'bg-operational-500';
             else if (vehicle.status === VehicleStatus.IN_REPAIR) stripColor = 'bg-brand-500';

             return (
              <div 
                key={vehicle.id}
                onClick={() => setSelectedJob(vehicle)}
                className="group bg-white rounded-2xl border border-industrial-200 shadow-sm transition-all duration-300 hover:shadow-md hover:border-brand-300 hover:-translate-y-1 active:scale-[0.99] overflow-hidden relative cursor-pointer animate-slide-up"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {/* Status Border Strip */}
                <div className={`absolute left-0 top-0 bottom-0 w-2 transition-colors duration-500 ${stripColor}`} />

                <div className="p-5 pl-7">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-bold text-industrial-400 uppercase tracking-wider mb-1 block">
                        {vehicle.make}
                      </span>
                      <h3 className="text-xl font-extrabold text-industrial-900 leading-none group-hover:text-brand-700 transition-colors">
                        {vehicle.model}
                      </h3>
                    </div>
                    <SeverityIndicator priority={vehicle.priority} />
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <div className="bg-industrial-100 text-industrial-600 px-2 py-1 rounded text-sm font-mono font-bold">
                        {vehicle.plate}
                      </div>
                    </div>
                    <StatusBadge status={vehicle.status} />
                  </div>

                  {/* Task Hint */}
                  <div className="mt-4 pt-3 border-t border-industrial-100 flex items-center gap-2 text-industrial-500 text-sm">
                    <Wrench className="w-4 h-4" />
                    <span className="truncate">
                      {vehicle.systems.find(s => s.status !== HealthStatus.GOOD)?.details || "Inspección General"}
                    </span>
                  </div>
                </div>
              </div>
             );
          })
        )}
      </div>
    </div>
  );
};

export default WorkshopDashboard;