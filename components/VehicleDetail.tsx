import React, { useState } from 'react';
import { Vehicle, VehicleStatus, HealthStatus } from '../types';
import HealthCard from './HealthCard';
import StatusBadge from './StatusBadge';
import SeverityIndicator from './SeverityIndicator';
import { Calendar, Wrench, CheckCircle2, Gauge, AlertCircle, History, ClipboardList, User, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface VehicleDetailProps {
  vehicle: Vehicle;
  onBack: () => void;
}

const VehicleDetail: React.FC<VehicleDetailProps> = ({ vehicle, onBack }) => {
  const [activeTab, setActiveTab] = useState<'status' | 'history'>('status');

  // Prepare chart data based on system health
  const healthData = [
    { name: 'Óptimo', value: vehicle.systems.filter(s => s.status === HealthStatus.GOOD).length, color: '#22c55e' },
    { name: 'Atención', value: vehicle.systems.filter(s => s.status === HealthStatus.WARNING).length, color: '#f59e0b' },
    { name: 'Crítico', value: vehicle.systems.filter(s => s.status === HealthStatus.CRITICAL).length, color: '#ef4444' },
  ].filter(d => d.value > 0);

  // Mileage Logic
  const mileageDiff = vehicle.nextServiceMileage - vehicle.mileage;
  const isOverdue = mileageDiff < 0;
  const isWarning = mileageDiff < 1000 && !isOverdue; // Less than 1000km to service

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="animate-fade-in p-6 max-w-7xl mx-auto space-y-6">
      {/* Header with Navigation */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
        <button 
          onClick={onBack}
          className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition-colors self-start md:self-auto"
        >
          ← Volver
        </button>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
             <h2 className="text-2xl font-bold text-gray-900">{vehicle.make} {vehicle.model}</h2>
             <span className="px-2 py-1 bg-slate-100 rounded text-slate-500 font-mono text-sm">{vehicle.plate}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-gray-500 text-sm">Año: {vehicle.year}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <StatusBadge status={vehicle.status} size="lg" />
          <SeverityIndicator priority={vehicle.priority} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Image & Progress (Always Visible) */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="relative h-48">
               <img src={vehicle.image} alt={vehicle.model} className="w-full h-full object-cover" />
               <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700 font-medium">Avance de Reparación</span>
                <span className="text-brand-600 font-bold">{vehicle.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className={`h-2.5 rounded-full transition-all duration-1000 ${vehicle.health === HealthStatus.CRITICAL ? 'bg-red-500' : 'bg-brand-600'}`}
                  style={{ width: `${vehicle.progress}%` }}
                ></div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>Entrega Estimada</span>
                  </div>
                  <span className="font-medium text-gray-900">{vehicle.estimatedCompletion}</span>
                </div>

                {/* --- MILEAGE SECTION --- */}
                <div className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Gauge className="w-4 h-4" />
                    <span>Kilometraje Actual</span>
                  </div>
                  <span className="font-bold text-lg text-slate-800 tracking-tight">
                    {vehicle.mileage.toLocaleString()} km
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
                   <div className="flex items-center gap-2 text-gray-600">
                     <Wrench className="w-4 h-4" />
                     <span>Próximo Service</span>
                   </div>
                   <div className="text-right">
                     <span className={`block font-bold ${isOverdue ? 'text-red-600' : isWarning ? 'text-amber-600' : 'text-slate-700'}`}>
                        {vehicle.nextServiceMileage.toLocaleString()} km
                     </span>
                     {isOverdue && (
                        <span className="text-[10px] text-red-500 font-bold flex items-center justify-end gap-1">
                           <AlertCircle className="w-3 h-3" /> Excedido por {Math.abs(mileageDiff).toLocaleString()} km
                        </span>
                     )}
                      {!isOverdue && isWarning && (
                        <span className="text-[10px] text-amber-500 font-bold">
                           Faltan {mileageDiff.toLocaleString()} km
                        </span>
                     )}
                   </div>
                </div>

                 <div className="flex items-center justify-between text-sm pt-2">
                   <div className="flex items-center gap-2 text-gray-600">
                    <StatusBadge status={vehicle.health} size="sm" showLabel={false} />
                    <span>Condición General</span>
                  </div>
                  <span className={`font-bold ${
                    vehicle.health === HealthStatus.CRITICAL ? 'text-red-600' : 
                    vehicle.health === HealthStatus.WARNING ? 'text-amber-600' : 'text-green-600'
                  }`}>
                    {vehicle.health === HealthStatus.CRITICAL ? 'Crítica' : vehicle.health === HealthStatus.WARNING ? 'Advertencia' : 'Buena'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Métricas de Salud</h3>
            <div className="h-48 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {healthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-slate-800">{vehicle.systems.length}</span>
                <span className="text-xs text-slate-400">Sistemas</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {healthData.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: d.color}}></span>
                  <span className="text-gray-600 font-medium">{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Tabbed Content */}
        <div className="lg:col-span-2 flex flex-col h-full">
          
          {/* Tabs */}
          <div className="flex gap-4 border-b border-gray-200 mb-6 px-1">
            <button
              onClick={() => setActiveTab('status')}
              className={`pb-3 text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'status' 
                  ? 'text-brand-600 border-b-2 border-brand-600' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              Diagnóstico Actual
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-3 text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'history' 
                  ? 'text-brand-600 border-b-2 border-brand-600' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <History className="w-4 h-4" />
              Historial de Servicio
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex-1 min-h-[500px]">
            
            {/* TAB: STATUS */}
            {activeTab === 'status' && (
              <div className="animate-fade-in space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-brand-500" />
                    Inspección de Sistemas
                  </h3>
                  <button className="text-sm text-brand-600 hover:text-brand-700 font-medium bg-brand-50 px-3 py-1.5 rounded-lg transition-colors">
                    Descargar Reporte PDF
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {vehicle.systems.map((system, idx) => (
                    <HealthCard key={idx} system={system} />
                  ))}
                </div>

                {vehicle.status === VehicleStatus.WAITING_APPROVAL && (
                  <div className="mt-8 p-6 bg-red-50 rounded-xl border border-red-200 flex flex-col items-start gap-4 animate-slide-up">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-red-100 rounded-full text-red-600 mt-1">
                         <Wrench className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-red-900">Aprobación Pendiente</h4>
                        <p className="text-red-700 mt-1 max-w-xl">
                          Se han detectado fallas críticas en los <strong>Frenos</strong> y el <strong>Sistema Hidráulico</strong> que comprometen la seguridad. 
                          Por favor contacte al jefe de taller para aprobar los repuestos.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 w-full sm:w-auto ml-auto pt-2">
                        <button className="px-6 py-2.5 bg-white border border-red-200 rounded-lg text-red-700 font-bold hover:bg-red-50 transition-colors w-full sm:w-auto">
                            Contactar Jefe de Taller
                        </button>
                        <button className="px-6 py-2.5 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 shadow-md shadow-red-200 w-full sm:w-auto">
                            Autorizar Procedimiento
                        </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: HISTORY */}
            {activeTab === 'history' && (
              <div className="animate-fade-in space-y-6">
                 <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <History className="w-5 h-5 text-brand-500" />
                    Bitácora de Reparaciones
                  </h3>
                </div>

                {(!vehicle.history || vehicle.history.length === 0) ? (
                  <div className="flex flex-col items-center justify-center py-20 text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
                    <ClipboardList className="w-12 h-12 mb-3 opacity-20" />
                    <p>No hay registros históricos disponibles para esta unidad.</p>
                  </div>
                ) : (
                  <div className="relative border-l-2 border-gray-100 ml-3 space-y-8 py-2">
                    {vehicle.history.map((record, idx) => (
                      <div key={record.id} className="relative pl-8 group">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm ${
                          record.type === 'Preventivo' ? 'bg-green-500' :
                          record.type === 'Correctivo' ? 'bg-amber-500' : 'bg-red-500'
                        }`}></div>

                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all">
                          <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2 mb-2">
                            <div>
                               <div className="flex items-center gap-2 mb-1">
                                 <span className="font-bold text-gray-900 text-lg">{record.date}</span>
                                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${
                                    record.type === 'Preventivo' ? 'bg-green-100 text-green-700' :
                                    record.type === 'Correctivo' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                 }`}>
                                   {record.type}
                                 </span>
                               </div>
                               <p className="text-gray-700 font-medium">{record.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                               <div className="flex items-center justify-end gap-1 text-gray-900 font-bold">
                                 <DollarSign className="w-3 h-3 text-gray-400" />
                                 {formatCurrency(record.cost)}
                               </div>
                               <div className="flex items-center justify-end gap-1 text-xs text-gray-500 mt-1">
                                  <Gauge className="w-3 h-3" />
                                  {record.mileageAtTime.toLocaleString()} km
                               </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-200 text-xs text-gray-500">
                             <User className="w-3 h-3" />
                             <span>Responsable: <span className="font-semibold text-gray-700">{record.mechanic}</span></span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;