import React, { useState, useMemo } from 'react';
import { Vehicle, HealthStatus, Priority } from '../types';
import VehicleCard from './VehicleCard';
import { 
  PieChart, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  CalendarDays, 
  ArrowRight,
  Filter,
  Truck,
  LayoutGrid,
  ArrowLeft,
  Activity
} from 'lucide-react';

interface ClientDashboardProps {
  vehicles: Vehicle[];
  onVehicleSelect: (vehicle: Vehicle) => void;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ vehicles, onVehicleSelect }) => {
  const [dashboardView, setDashboardView] = useState<'overview' | 'fleet'>('overview');
  const [filterStatus, setFilterStatus] = useState<HealthStatus | 'all'>('all');

  // Calculate Fleet Stats
  const stats = useMemo(() => {
    return {
      total: vehicles.length,
      critical: vehicles.filter(v => v.health === HealthStatus.CRITICAL).length,
      warning: vehicles.filter(v => v.health === HealthStatus.WARNING).length,
      good: vehicles.filter(v => v.health === HealthStatus.GOOD).length,
    };
  }, [vehicles]);

  // Calculate Maintenance Alerts
  const maintenanceAlerts = useMemo(() => {
    const today = new Date();
    return vehicles
      .map(v => {
        const nextDate = new Date(v.nextMaintenanceDate);
        const diffTime = nextDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let status: 'overdue' | 'upcoming' | 'ok' = 'ok';
        if (diffDays < 0) status = 'overdue';
        else if (diffDays <= 30) status = 'upcoming';

        return { vehicle: v, days: diffDays, status };
      })
      .filter(alert => alert.status !== 'ok')
      .sort((a, b) => a.days - b.days); // Sort by urgency
  }, [vehicles]);

  const filteredVehicles = filterStatus === 'all' 
    ? vehicles 
    : vehicles.filter(v => v.health === filterStatus);

  const handleNavigateToFleet = (filter: HealthStatus | 'all') => {
    setFilterStatus(filter);
    setDashboardView('fleet');
  };

  // --- VIEW: FLEET LIST (INVENTORY) ---
  if (dashboardView === 'fleet') {
    return (
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        {/* Header List */}
        <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-industrial-200 shadow-sm sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDashboardView('overview')}
              className="p-2 hover:bg-industrial-100 rounded-full transition-colors text-industrial-600"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-industrial-900">Flota Disponible</h2>
              <p className="text-sm text-industrial-500">
                Mostrando {filteredVehicles.length} de {vehicles.length} unidades
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto">
             <button 
               onClick={() => setFilterStatus('all')}
               className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${filterStatus === 'all' ? 'bg-industrial-800 text-white' : 'bg-industrial-100 text-industrial-600 hover:bg-industrial-200'}`}
             >
               Todos
             </button>
             <button 
               onClick={() => setFilterStatus(HealthStatus.CRITICAL)}
               className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${filterStatus === HealthStatus.CRITICAL ? 'bg-critical-600 text-white' : 'bg-critical-50 text-critical-700 hover:bg-critical-100'}`}
             >
               <XCircle className="w-4 h-4" /> Críticos ({stats.critical})
             </button>
             <button 
               onClick={() => setFilterStatus(HealthStatus.WARNING)}
               className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${filterStatus === HealthStatus.WARNING ? 'bg-attention-500 text-white' : 'bg-attention-50 text-attention-700 hover:bg-attention-100'}`}
             >
               <AlertTriangle className="w-4 h-4" /> Atención ({stats.warning})
             </button>
              <button 
               onClick={() => setFilterStatus(HealthStatus.GOOD)}
               className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${filterStatus === HealthStatus.GOOD ? 'bg-operational-600 text-white' : 'bg-operational-50 text-operational-700 hover:bg-operational-100'}`}
             >
               <CheckCircle2 className="w-4 h-4" /> Operativos ({stats.good})
             </button>
          </div>
        </div>

        {/* List Content */}
        <div className="space-y-4">
            {filteredVehicles.length === 0 ? (
               <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-industrial-200 border-dashed">
                 <Truck className="w-12 h-12 text-industrial-300 mb-3" />
                 <p className="text-industrial-500 font-medium">No se encontraron unidades en esta categoría.</p>
                 <button onClick={() => setFilterStatus('all')} className="text-brand-600 font-bold mt-2 hover:underline">
                   Ver toda la flota
                 </button>
               </div>
            ) : (
              filteredVehicles.map(vehicle => (
                <VehicleCard 
                  key={vehicle.id} 
                  vehicle={vehicle} 
                  onClick={onVehicleSelect} 
                />
              ))
            )}
        </div>
      </div>
    );
  }

  // --- VIEW: OVERVIEW (DASHBOARD SUMMARY) ---
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      
      {/* 1. Header & Global KPI */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-industrial-900">Constructora del Norte S.A.</h2>
            <p className="text-industrial-500 text-sm">Resumen Ejecutivo</p>
          </div>
          <div className="text-right">
             <span className="text-3xl font-bold text-industrial-900">{stats.good}/{stats.total}</span>
             <span className="text-sm text-industrial-500 block">Indice de Disponibilidad</span>
          </div>
        </div>
        
        {/* Health Bar */}
        <div className="h-4 w-full bg-industrial-100 rounded-full overflow-hidden flex">
          <div style={{ width: `${(stats.critical / stats.total) * 100}%` }} className="bg-critical-500"></div>
          <div style={{ width: `${(stats.warning / stats.total) * 100}%` }} className="bg-attention-500"></div>
          <div style={{ width: `${(stats.good / stats.total) * 100}%` }} className="bg-operational-500"></div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Col: Main Navigation & Status */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Action Card: FLEET ACCESS */}
          <div 
            onClick={() => handleNavigateToFleet('all')}
            className="group relative bg-brand-900 rounded-3xl p-8 overflow-hidden cursor-pointer shadow-xl transition-all hover:shadow-2xl hover:scale-[1.01]"
          >
             <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10 group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-500">
               <Truck className="w-64 h-64 text-white" />
             </div>
             
             <div className="relative z-10 flex flex-col items-start h-full justify-between gap-8">
                <div>
                  <div className="flex items-center gap-2 text-brand-300 font-bold mb-2">
                    <LayoutGrid className="w-5 h-5" />
                    <span>Inventario Total</span>
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-2">{stats.total} Unidades</h3>
                  <p className="text-brand-100 max-w-md">
                    Acceda al listado completo de vehículos, historial de reparaciones y estados en tiempo real.
                  </p>
                </div>
                
                <button className="bg-white text-brand-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 group-hover:gap-4 transition-all shadow-lg">
                  Ver Flota Completa
                  <ArrowRight className="w-5 h-5" />
                </button>
             </div>
          </div>

          {/* Quick Filter Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <button 
              onClick={() => handleNavigateToFleet(HealthStatus.CRITICAL)}
              className="p-5 rounded-2xl bg-white border border-industrial-200 hover:border-critical-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-critical-50 rounded-lg text-critical-600 group-hover:bg-critical-100 transition-colors">
                  <XCircle className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-industrial-900">{stats.critical}</span>
              </div>
              <span className="text-sm font-bold text-critical-700 group-hover:underline">Estado Crítico</span>
              <p className="text-xs text-industrial-500 mt-1">Requieren acción inmediata</p>
            </button>

            <button 
              onClick={() => handleNavigateToFleet(HealthStatus.WARNING)}
              className="p-5 rounded-2xl bg-white border border-industrial-200 hover:border-attention-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-attention-50 rounded-lg text-attention-600 group-hover:bg-attention-100 transition-colors">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-industrial-900">{stats.warning}</span>
              </div>
              <span className="text-sm font-bold text-attention-700 group-hover:underline">En Observación</span>
              <p className="text-xs text-industrial-500 mt-1">Alertas preventivas</p>
            </button>

            <button 
              onClick={() => handleNavigateToFleet(HealthStatus.GOOD)}
              className="p-5 rounded-2xl bg-white border border-industrial-200 hover:border-operational-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-operational-50 rounded-lg text-operational-600 group-hover:bg-operational-100 transition-colors">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-industrial-900">{stats.good}</span>
              </div>
              <span className="text-sm font-bold text-operational-700 group-hover:underline">Operativos</span>
              <p className="text-xs text-industrial-500 mt-1">Disponibles para uso</p>
            </button>
          </div>
        </div>

        {/* Right Col: Widgets */}
        <div className="space-y-6">
          
          {/* AI Assist Mini */}
          <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-6 text-white relative overflow-hidden shadow-lg">
             <div className="absolute top-0 right-0 p-4 opacity-20">
                <Activity className="w-32 h-32 text-white" />
             </div>
             <h3 className="font-bold text-lg mb-2 relative z-10">Asistente Técnico IA</h3>
             <p className="text-brand-100 text-sm mb-6 relative z-10 leading-relaxed">
               ¿Dudas sobre un fallo? Sube una foto o describe el problema y obtén un diagnóstico instantáneo.
             </p>
             <button className="relative z-10 w-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold py-3 rounded-xl hover:bg-white hover:text-brand-900 transition-all">
               Iniciar Diagnóstico
             </button>
          </div>

          {/* Maintenance Widget */}
          <div className="bg-white rounded-2xl shadow-sm border border-industrial-200 overflow-hidden">
            <div className="p-4 border-b border-industrial-100 bg-industrial-50 flex items-center gap-2">
               <CalendarDays className="w-5 h-5 text-industrial-500" />
               <h3 className="font-bold text-industrial-800 text-sm">Próximos Vencimientos</h3>
            </div>
            <div className="divide-y divide-industrial-100 max-h-[300px] overflow-y-auto">
              {maintenanceAlerts.length === 0 ? (
                 <div className="p-6 text-center text-sm text-industrial-500">
                    Todo al día.
                 </div>
              ) : (
                maintenanceAlerts.map((alert, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between hover:bg-industrial-50 transition-colors group cursor-pointer" onClick={() => onVehicleSelect(alert.vehicle)}>
                    <div className="flex items-center gap-3">
                       <div className={`w-2 h-2 rounded-full ${alert.status === 'overdue' ? 'bg-critical-500' : 'bg-attention-500'}`}></div>
                       <div>
                        <div className="font-bold text-industrial-800 text-xs sm:text-sm">{alert.vehicle.plate}</div>
                        <div className="text-[10px] text-industrial-500">{alert.vehicle.model}</div>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className={`block text-[10px] font-bold uppercase ${
                         alert.status === 'overdue' ? 'text-critical-600' : 'text-attention-600'
                       }`}>
                         {alert.status === 'overdue' ? 'VENCIDO' : 'PRÓXIMO'}
                       </span>
                       <span className="text-[10px] text-industrial-400 font-medium">
                         {alert.days < 0 ? `Hace ${Math.abs(alert.days)} días` : `En ${alert.days} días`}
                       </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;