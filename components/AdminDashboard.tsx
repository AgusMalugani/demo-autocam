import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { 
  Activity, 
  AlertOctagon, 
  Wrench, 
  PauseCircle, 
  TrendingUp, 
  Users, 
  Building, 
  Package, 
  Settings,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';

// Mock Data for Charts
const STATUS_DATA = [
  { name: 'En Proceso', value: 12, color: '#0ea5e9' },
  { name: 'Esperando Repuesto', value: 8, color: '#f59e0b' },
  { name: 'En Cola', value: 5, color: '#64748b' },
  { name: 'Finalizados (Semana)', value: 18, color: '#22c55e' },
];

const FAULTS_DATA = [
  { name: 'Frenos', count: 15 },
  { name: 'Hidráulico', count: 12 },
  { name: 'Motor', count: 8 },
  { name: 'Eléctrico', count: 6 },
  { name: 'Neumáticos', count: 5 },
];

const BOTTLENECK_DATA = [
  { stage: 'Diagnóstico', count: 4, capacity: 10, status: 'ok' },
  { stage: 'Aprobación', count: 6, capacity: 10, status: 'warning' },
  { stage: 'Reparación', count: 12, capacity: 15, status: 'ok' },
  { stage: 'Repuestos', count: 8, capacity: 5, status: 'critical' }, // Bottleneck
  { stage: 'Control Calidad', count: 2, capacity: 8, status: 'ok' },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8 animate-fade-in pb-10">
      
      {/* 1. Strategic Header (KPIs) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Órdenes Activas', value: '24', trend: '+12%', icon: Activity, color: 'text-brand-600', bg: 'bg-brand-50' },
          { label: 'Casos Críticos', value: '5', trend: '+2', icon: AlertOctagon, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'En Taller', value: '18', trend: '85% Ocup.', icon: Wrench, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Bloqueados', value: '8', trend: 'Repuestos', icon: PauseCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between group hover:border-brand-200 transition-all">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">{kpi.label}</p>
              <h3 className="text-3xl font-bold text-slate-900">{kpi.value}</h3>
              <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-slate-600 bg-slate-100 w-fit px-2 py-0.5 rounded">
                <TrendingUp className="w-3 h-3" />
                {kpi.trend}
              </div>
            </div>
            <div className={`p-3 rounded-lg ${kpi.bg} ${kpi.color} group-hover:scale-110 transition-transform`}>
              <kpi.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. General Status & Charts (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Workflow / Bottlenecks */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">Flujo de Taller & Cuellos de Botella</h3>
              <span className="text-xs text-slate-400">Actualizado hace 5 min</span>
            </div>
            <div className="space-y-6">
              {BOTTLENECK_DATA.map((stage, idx) => {
                const percentage = (stage.count / stage.capacity) * 100;
                const isCritical = stage.status === 'critical';
                const isWarning = stage.status === 'warning';
                
                return (
                  <div key={idx} className="relative">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold text-slate-700">{stage.stage}</span>
                      <span className={`${isCritical ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
                        {stage.count} / {stage.capacity}
                      </span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          isCritical ? 'bg-red-500' : isWarning ? 'bg-amber-400' : 'bg-brand-500'
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      ></div>
                    </div>
                    {isCritical && (
                      <div className="absolute -right-2 top-0 transform translate-x-full ml-4 hidden xl:flex items-center gap-1 text-xs text-red-600 font-bold bg-red-50 px-2 py-1 rounded border border-red-100">
                        <AlertTriangle className="w-3 h-3" />
                        ATASCO
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Status Distribution */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Estado de Órdenes</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={STATUS_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {STATUS_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                {STATUS_DATA.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-600">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            {/* Top Faults */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Fallas Recurrentes (Mes)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={FAULTS_DATA} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="count" fill="#64748b" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>

        {/* 3. Side Panel: Issues & Management (1/3 width) */}
        <div className="space-y-8">
          
          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Gestión Rápida</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-all group">
                <Building className="w-6 h-6 text-slate-400 group-hover:text-brand-600" />
                <span className="text-sm font-semibold text-slate-600 group-hover:text-brand-700">Empresas</span>
              </button>
               <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-all group">
                <Users className="w-6 h-6 text-slate-400 group-hover:text-brand-600" />
                <span className="text-sm font-semibold text-slate-600 group-hover:text-brand-700">Usuarios</span>
              </button>
               <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-all group">
                <Package className="w-6 h-6 text-slate-400 group-hover:text-brand-600" />
                <span className="text-sm font-semibold text-slate-600 group-hover:text-brand-700">Repuestos</span>
              </button>
               <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-all group">
                <Settings className="w-6 h-6 text-slate-400 group-hover:text-brand-600" />
                <span className="text-sm font-semibold text-slate-600 group-hover:text-brand-700">Config</span>
              </button>
            </div>
          </div>

          {/* Problematic Models */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-red-500" />
              Modelos Críticos
            </h3>
            <div className="space-y-4">
              {[
                { model: 'CAT 797F', issues: 8, cost: 'Alto Impacto' },
                { model: 'Komatsu PC200', issues: 5, cost: 'Medio Impacto' },
                { model: 'Volvo FMX', issues: 3, cost: 'Bajo Impacto' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                  <div>
                    <div className="font-bold text-sm">{item.model}</div>
                    <div className="text-xs text-slate-400">{item.cost}</div>
                  </div>
                  <div className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">
                    {item.issues} Incidencias
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 flex items-center justify-center gap-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
              Ver reporte detallado <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;