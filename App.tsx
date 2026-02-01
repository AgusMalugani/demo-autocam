import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import VehicleDetail from './components/VehicleDetail';
import ClientDashboard from './components/ClientDashboard';
import WorkshopDashboard from './components/WorkshopDashboard';
import DriverDashboard from './components/DriverDashboard';
import AdminDashboard from './components/AdminDashboard';
import { Vehicle, VehicleStatus, HealthStatus, Priority } from './types';
import { Activity, Search, Bell, Menu, LogOut, LayoutDashboard, Settings, Filter, Wrench, Truck, ShieldCheck } from 'lucide-react';

// Mock Data
const MOCK_VEHICLES: Vehicle[] = [
  {
    id: '1',
    make: 'Volkswagen',
    model: 'Constellation 320',
    year: 2023,
    plate: 'AE-456-CD',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    status: VehicleStatus.WAITING_APPROVAL,
    health: HealthStatus.CRITICAL,
    priority: Priority.URGENT,
    progress: 35,
    estimatedCompletion: '18/10/2025',
    costEstimate: 4500000,
    lastMaintenance: '2024-12-10',
    nextMaintenanceDate: '2025-02-15', // Vencido para demo
    mileage: 125400,
    nextServiceMileage: 120000, // Excedido por 5400km
    systems: [
      { name: 'Sistema de Inyección', status: HealthStatus.CRITICAL, details: 'Inyectores obstruidos, pérdida de potencia severa.' },
      { name: 'Frenos de Aire', status: HealthStatus.WARNING, details: 'Desgaste irregular en zapatas traseras.' },
      { name: 'Neumáticos', status: HealthStatus.GOOD, details: 'Profundidad de dibujo aceptable.' }
    ],
    history: [
      { id: 'h1', date: '2024-12-10', type: 'Preventivo', description: 'Service 100.000km: Cambio de aceite, filtros y revisión general.', cost: 850000, mileageAtTime: 100000, mechanic: 'J. Méndez' },
      { id: 'h2', date: '2024-08-15', type: 'Correctivo', description: 'Reemplazo de alternador por falla de carga.', cost: 450000, mileageAtTime: 85400, mechanic: 'M. Rossi' }
    ]
  },
  {
    id: '2',
    make: 'Volkswagen',
    model: 'Constellation 250',
    year: 2021,
    plate: 'AD-123-XY',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    status: VehicleStatus.READY,
    health: HealthStatus.GOOD,
    priority: Priority.LOW,
    progress: 100,
    estimatedCompletion: 'Finalizado',
    costEstimate: 85000,
    lastMaintenance: '2025-03-01',
    nextMaintenanceDate: '2025-09-01', // OK
    mileage: 45200,
    nextServiceMileage: 60000, // OK
    systems: [
      { name: 'Motor Cummins', status: HealthStatus.GOOD, details: 'Niveles de fluidos y filtros OK.' },
      { name: 'Sistema Eléctrico', status: HealthStatus.GOOD, details: 'Baterías con carga óptima.' },
      { name: 'Carrocería', status: HealthStatus.GOOD, details: 'Sin daños visibles.' }
    ],
    history: [
      { id: 'h3', date: '2025-03-01', type: 'Preventivo', description: 'Mantenimiento programado: Alineación y balanceo.', cost: 85000, mileageAtTime: 45000, mechanic: 'L. Pérez' },
      { id: 'h4', date: '2024-10-10', type: 'Incidente', description: 'Reparación de paragolpes delantero derecho.', cost: 120000, mileageAtTime: 38000, mechanic: 'Taller Externo' }
    ]
  },
  {
    id: '3',
    make: 'Volkswagen',
    model: 'Constellation 280',
    year: 2022,
    plate: 'AF-987-ZZ',
    image: 'https://images.unsplash.com/photo-1506469717960-433cebe3f07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    status: VehicleStatus.IN_DIAGNOSTICS,
    health: HealthStatus.WARNING,
    priority: Priority.HIGH,
    progress: 15,
    estimatedCompletion: 'Pendiente',
    costEstimate: 0,
    lastMaintenance: '2025-01-20',
    nextMaintenanceDate: '2025-07-20', // OK
    mileage: 79800,
    nextServiceMileage: 80000, // Muy cerca
    systems: [
      { name: 'Transmisión', status: HealthStatus.WARNING, details: 'Dificultad en paso de marchas (3ra a 4ta).' },
      { name: 'Suspensión', status: HealthStatus.GOOD, details: 'Amortiguadores en buen estado.' },
      { name: 'Cabina', status: HealthStatus.GOOD, details: 'Instrumental operativo.' }
    ],
    history: [
      { id: 'h5', date: '2025-01-20', type: 'Preventivo', description: 'Cambio de fluidos de transmisión.', cost: 250000, mileageAtTime: 75000, mechanic: 'J. Méndez' }
    ]
  },
  {
    id: '4',
    make: 'Volkswagen',
    model: 'Delivery 11.180',
    year: 2024,
    plate: 'AG-555-BB',
    image: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    status: VehicleStatus.WAITING_PARTS,
    health: HealthStatus.WARNING,
    priority: Priority.MEDIUM,
    progress: 60,
    estimatedCompletion: '25/10/2025',
    costEstimate: 1200000,
    lastMaintenance: '2025-02-05',
    nextMaintenanceDate: '2025-08-05', // Próximo
    mileage: 15500,
    nextServiceMileage: 15000, // Levemente pasado
    systems: [
      { name: 'Sistema de Refrigeración', status: HealthStatus.WARNING, details: 'Fuga lenta en radiador.' },
      { name: 'Luces', status: HealthStatus.GOOD, details: 'Todas operativas.' }
    ],
    history: []
  },
    {
    id: '5',
    make: 'Volkswagen',
    model: 'Constellation 320 (Chasis Largo)',
    year: 2023,
    plate: 'AE-999-CC',
    image: 'https://images.unsplash.com/photo-1579547621869-0ddb29f3d226?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    status: VehicleStatus.IN_REPAIR,
    health: HealthStatus.WARNING,
    priority: Priority.MEDIUM,
    progress: 80,
    estimatedCompletion: '22/10/2025',
    costEstimate: 350000,
    lastMaintenance: '2024-11-10',
    nextMaintenanceDate: '2025-05-10', // OK
    mileage: 92000,
    nextServiceMileage: 100000, // OK
    systems: [
      { name: 'Eje Trasero', status: HealthStatus.WARNING, details: 'Ajuste de diferencial requerido.' },
      { name: 'Frenos', status: HealthStatus.GOOD, details: 'Pastillas nuevas.' }
    ],
    history: [
       { id: 'h6', date: '2024-11-10', type: 'Preventivo', description: 'Revisión general de sistema de frenos.', cost: 180000, mileageAtTime: 88000, mechanic: 'M. Rossi' },
       { id: 'h7', date: '2024-05-20', type: 'Preventivo', description: 'Service 80.000km completo.', cost: 650000, mileageAtTime: 80000, mechanic: 'J. Méndez' },
       { id: 'h8', date: '2024-01-15', type: 'Correctivo', description: 'Reemplazo de parabrisas por fisura.', cost: 300000, mileageAtTime: 65000, mechanic: 'Taller Externo' }
    ]
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard' | 'detail' | 'workshop' | 'driver' | 'admin'>('landing');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const handleLogin = () => setView('dashboard');
  const handleLogout = () => {
    setView('landing');
    setSelectedVehicle(null);
  };

  const handleSelectVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setView('detail');
  };

  const handleBackToDashboard = () => {
    setSelectedVehicle(null);
    setView('dashboard');
  };

  if (view === 'landing') {
    return <LandingPage onEnterApp={handleLogin} />;
  }

  // --- LAYOUT LOGIC ---
  
  // Immersive Views (Driver & Workshop) - Full Height, No App Header, No Global Scroll
  // They handle their own scrolling internally.
  const isImmersiveView = view === 'driver' || view === 'workshop';

  return (
    <div className="h-screen bg-slate-50 font-sans text-slate-900 flex flex-col md:flex-row overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex w-16 lg:w-64 bg-slate-900 text-white flex-shrink-0 flex-col transition-all duration-300">
        <div className="p-4 lg:p-6 flex items-center justify-center lg:justify-start gap-2 border-b border-slate-800 h-16">
           <Activity className="w-8 h-8 lg:w-6 h-6 text-brand-500" />
           <span className="font-bold text-lg tracking-tight hidden lg:block">AutoCam Pro</span>
        </div>
        
        <nav className="flex-1 p-2 lg:p-4 space-y-2 overflow-y-auto">
          <button 
            onClick={() => setView('dashboard')}
            className={`w-full flex items-center justify-center lg:justify-start gap-3 px-2 lg:px-4 py-3 rounded-lg transition-colors ${view === 'dashboard' ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/50' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            title="Panel Principal"
          >
            <LayoutDashboard className="w-6 h-6 lg:w-5 lg:h-5" />
            <span className="font-medium hidden lg:block">Panel Principal</span>
          </button>
           <button 
            onClick={() => setView('workshop')}
            className={`w-full flex items-center justify-center lg:justify-start gap-3 px-2 lg:px-4 py-3 rounded-lg transition-colors ${view === 'workshop' ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/50' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            title="Vista Taller"
          >
            <Wrench className="w-6 h-6 lg:w-5 lg:h-5" />
            <span className="font-medium hidden lg:block">Vista Taller</span>
          </button>
           <button 
            onClick={() => setView('driver')}
            className={`w-full flex items-center justify-center lg:justify-start gap-3 px-2 lg:px-4 py-3 rounded-lg transition-colors ${view === 'driver' ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/50' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            title="Vista Operador"
          >
            <Truck className="w-6 h-6 lg:w-5 lg:h-5" />
            <span className="font-medium hidden lg:block">Vista Operador</span>
          </button>
          
           <div className="pt-4 mt-4 border-t border-slate-800">
             <button 
              onClick={() => setView('admin')}
              className={`w-full flex items-center justify-center lg:justify-start gap-3 px-2 lg:px-4 py-3 rounded-lg transition-colors ${view === 'admin' ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/50' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              title="Admin Panel"
            >
              <ShieldCheck className="w-6 h-6 lg:w-5 lg:h-5" />
              <span className="font-medium hidden lg:block">Admin Panel</span>
            </button>
           </div>
        </nav>
        
        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="w-full flex items-center justify-center lg:justify-start gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <LogOut className="w-5 h-5 lg:w-4 lg:h-4" />
            <span className="hidden lg:inline">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-slate-100">
        
        {/* Render Immersive Views (No App Header, No Global Padding) */}
        {isImmersiveView ? (
          <div className="flex-1 h-full w-full overflow-hidden relative">
            {view === 'driver' && <DriverDashboard vehicle={MOCK_VEHICLES[0]} />}
            {view === 'workshop' && <WorkshopDashboard vehicles={MOCK_VEHICLES} />}
          </div>
        ) : (
          /* Render Standard Views (With Header, With Padding, With Scroll) */
          <>
            <header className="bg-white border-b border-slate-200 h-16 flex-shrink-0 flex items-center justify-between px-6 z-10 shadow-sm">
              <h1 className="text-xl font-bold text-slate-800">
                {view === 'dashboard' && 'Control de Flota'}
                {view === 'admin' && 'Torre de Control'}
                {view === 'detail' && 'Detalle de Unidad'}
              </h1>
              <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Buscar unidad..." className="pl-9 pr-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-64" />
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold border border-brand-200 shadow-sm">
                  JS
                </div>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
              {view === 'dashboard' && (
                <ClientDashboard 
                  vehicles={MOCK_VEHICLES} 
                  onVehicleSelect={handleSelectVehicle} 
                />
              )}

              {view === 'admin' && (
                <AdminDashboard />
              )}

              {view === 'detail' && selectedVehicle && (
                 <VehicleDetail vehicle={selectedVehicle} onBack={handleBackToDashboard} />
              )}
            </div>
          </>
        )}
        
        {/* Mobile Navigation Bar (Visible only on mobile) */}
        <div className="md:hidden flex-shrink-0 bg-slate-900 z-50 flex justify-around items-center h-16 px-4">
           <button onClick={() => setView('dashboard')} className={`flex flex-col items-center gap-1 ${view === 'dashboard' ? 'text-brand-400' : 'text-slate-400'}`}>
             <LayoutDashboard className="w-5 h-5" />
             <span className="text-[10px]">Cliente</span>
          </button>
          <button onClick={() => setView('workshop')} className={`flex flex-col items-center gap-1 ${view === 'workshop' ? 'text-brand-400' : 'text-slate-400'}`}>
             <Wrench className="w-5 h-5" />
             <span className="text-[10px]">Taller</span>
          </button>
          <button onClick={() => setView('driver')} className={`flex flex-col items-center gap-1 ${view === 'driver' ? 'text-brand-400' : 'text-slate-400'}`}>
             <Truck className="w-5 h-5" />
             <span className="text-[10px]">Operador</span>
          </button>
        </div>

      </main>
    </div>
  );
};

export default App;