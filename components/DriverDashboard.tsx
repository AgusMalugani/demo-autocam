import React, { useState } from 'react';
import { Vehicle, HealthStatus } from '../types';
import { 
  ShieldCheck, 
  AlertTriangle, 
  XCircle, 
  Camera, 
  Mic, 
  Send, 
  Check, 
  ChevronLeft,
  CalendarDays,
  Truck
} from 'lucide-react';

interface DriverDashboardProps {
  vehicle: Vehicle;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ vehicle }) => {
  const [isReporting, setIsReporting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  
  // Checklist State
  const [checklist, setChecklist] = useState({
    oil: false,
    tires: false,
    lights: false,
    brakes: false,
    water: false
  });

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const allChecked = Object.values(checklist).every(Boolean);

  // --- LOGIC: Visual Config based on Health ---
  const getStatusConfig = () => {
    switch (vehicle.health) {
      case HealthStatus.GOOD:
        return { 
          bg: 'bg-operational-500', 
          icon: ShieldCheck, 
          label: 'OPERATIVO', 
          subLabel: 'Unidad habilitada',
          buttonColor: 'text-operational-600',
          heroAnimation: ''
        };
      case HealthStatus.WARNING:
        return { 
          bg: 'bg-attention-500', 
          icon: AlertTriangle, 
          label: 'REVISIÓN', 
          subLabel: 'Reportar al final del turno',
          buttonColor: 'text-attention-600',
          heroAnimation: ''
        };
      case HealthStatus.CRITICAL:
        return { 
          bg: 'bg-critical-600', 
          icon: XCircle, 
          label: 'DETENER', 
          subLabel: 'Prohibido operar. Contactar Taller.',
          buttonColor: 'text-critical-600',
          heroAnimation: 'animate-pulse-slow' // Breathing effect for Critical
        };
      default:
        return { bg: 'bg-industrial-500', icon: Truck, label: '-', subLabel: '-', buttonColor: 'text-industrial-600', heroAnimation: '' };
    }
  };

  const config = getStatusConfig();
  const StatusIcon = config.icon;

  const handleSubmitReport = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setReportSuccess(true);
      setTimeout(() => {
        setReportSuccess(false);
        setIsReporting(false);
      }, 2000);
    }, 1500);
  };

  // --- VIEW: REPORT PROBLEM ---
  if (isReporting) {
    return (
      <div className="flex flex-col h-full bg-industrial-50 animate-fade-in z-50 absolute inset-0">
        {/* Simple Header */}
        <div className="bg-white p-4 flex items-center shadow-sm z-10 shrink-0">
          <button 
            onClick={() => setIsReporting(false)}
            className="p-4 -ml-2 rounded-full hover:bg-industrial-100 active:bg-industrial-200 transition-colors"
          >
            <ChevronLeft className="w-8 h-8 text-industrial-700" />
          </button>
          <h1 className="text-2xl font-bold text-industrial-900 ml-2">Reportar Incidencia</h1>
        </div>

        {/* Form Body - Scrollable */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          <div className="space-y-2 animate-slide-up">
            <label className="text-lg font-bold text-industrial-700 block">Descripción de la falla</label>
            <textarea 
              className="w-full h-40 p-5 text-lg rounded-2xl border-2 border-industrial-300 bg-white focus:border-brand-500 focus:ring-0 resize-none placeholder:text-industrial-400 transition-colors"
              placeholder="Ej: Vibración excesiva en el eje delantero..."
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
             <button className="flex flex-col items-center justify-center gap-2 h-32 bg-white border-2 border-industrial-300 border-dashed rounded-2xl active:bg-brand-50 active:border-brand-500 active:scale-95 transition-all text-industrial-500 hover:border-brand-300">
               <Camera className="w-10 h-10" />
               <span className="font-bold">EVIDENCIA</span>
             </button>
             <button className="flex flex-col items-center justify-center gap-2 h-32 bg-white border-2 border-industrial-300 border-dashed rounded-2xl active:bg-brand-50 active:border-brand-500 active:scale-95 transition-all text-industrial-500 hover:border-brand-300">
               <Mic className="w-10 h-10" />
               <span className="font-bold">AUDIO</span>
             </button>
          </div>
        </div>

        {/* Submit Footer - Fixed at bottom */}
        <div className="p-6 bg-white border-t border-industrial-200 shrink-0 safe-area-bottom">
          {reportSuccess ? (
            <div className="w-full py-4 bg-operational-500 rounded-2xl flex items-center justify-center gap-3 text-white font-bold text-xl animate-pop">
              <Check className="w-8 h-8" />
              ¡Enviado!
            </div>
          ) : (
            <button 
              onClick={handleSubmitReport}
              disabled={isSubmitting}
              className="w-full py-5 bg-industrial-900 rounded-2xl text-white font-bold text-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:scale-100 hover:shadow-xl hover:bg-black"
            >
              {isSubmitting ? 'Enviando...' : (
                <>
                  <Send className="w-6 h-6" />
                  CONFIRMAR REPORTE
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- VIEW: HOME (STATUS) ---
  return (
    <div className="flex flex-col h-full bg-industrial-100 overflow-hidden relative">
      
      {/* 1. STATUS HERO SECTION (Fixed Top) */}
      <div className={`relative transition-colors duration-1000 ease-in-out ${config.bg} ${config.heroAnimation} pt-6 pb-12 px-6 rounded-b-[2.5rem] shadow-xl z-20 flex flex-col items-center justify-center shrink-0`}>
        
        {/* Header Row */}
        <div className="w-full flex justify-between items-center mb-4">
           <div className="bg-black/20 backdrop-blur-md text-white/90 px-3 py-1.5 rounded-full font-mono text-xs font-bold border border-white/10 max-w-[55%] truncate">
            {vehicle.plate} • {vehicle.model}
          </div>
           <div className="flex items-center gap-1.5 text-white/80 text-xs font-medium bg-black/20 px-3 py-1.5 rounded-full whitespace-nowrap">
             <CalendarDays className="w-3 h-3" />
             <span>Serv: {vehicle.nextMaintenanceDate}</span>
          </div>
        </div>

        {/* Main Indicator */}
        <div className="flex flex-col items-center gap-3 w-full">
           <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm border-[3px] border-white/30 shadow-lg animate-pop">
             <StatusIcon className="w-8 h-8 text-white drop-shadow-md" />
           </div>
           
           <div className="text-center space-y-1">
             <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-sm animate-slide-up leading-none">
               {config.label}
             </h1>
             <div className="text-white/90 text-sm font-medium animate-slide-up opacity-90 px-4">
               {config.subLabel}
             </div>
           </div>
        </div>
      </div>

      {/* 2. ACTIONS SECTION (Scrollable Bottom) */}
      <div className="flex-1 overflow-y-auto z-10 relative -mt-8 pt-8">
         <div className="px-4 pb-6 space-y-4">
            {/* Main CTA: Report Issue */}
            <button 
              onClick={() => setIsReporting(true)}
              className="w-full bg-white rounded-2xl p-5 shadow-lg border-b-4 border-industrial-200 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-between group hover:shadow-xl mt-2"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-industrial-50 ${config.buttonColor} transition-all duration-300 group-hover:scale-110 group-hover:bg-opacity-80`}>
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <span className="block text-xl font-black text-industrial-800">Reportar Anomalía</span>
                  <span className="text-industrial-500 text-sm font-medium">Registrar falla o ruido</span>
                </div>
              </div>
              <div className="bg-industrial-50 rounded-full p-2 group-hover:bg-industrial-100 transition-colors">
                <ChevronLeft className="w-5 h-5 text-industrial-300 rotate-180" />
              </div>
            </button>

            {/* Daily Checklist */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-industrial-100 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-industrial-800 text-base">Inspección Pre-Uso</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded transition-colors duration-300 ${allChecked ? 'bg-operational-100 text-operational-700' : 'bg-industrial-100 text-industrial-500'}`}>
                  {Object.values(checklist).filter(Boolean).length}/5
                </span>
              </div>
              
              <div className="grid grid-cols-1 gap-2.5">
                {[
                  { id: 'oil', label: 'Nivel Aceite Motor' },
                  { id: 'water', label: 'Nivel Refrigerante' },
                  { id: 'tires', label: 'Presión Neumáticos' },
                  { id: 'lights', label: 'Luces / Señalización' },
                  { id: 'brakes', label: 'Sistema de Frenos' },
                ].map((item, idx) => {
                  const isChecked = checklist[item.id as keyof typeof checklist];
                  return (
                  <button 
                    key={item.id}
                    onClick={() => toggleCheck(item.id as keyof typeof checklist)}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-300 ${
                      isChecked 
                        ? 'bg-operational-50 border-operational-500 text-operational-800' 
                        : 'bg-industrial-50 border-industrial-100 text-industrial-600 hover:border-industrial-300'
                    }`}
                    style={{ transitionDelay: `${idx * 30}ms` }}
                  >
                    <span className="font-bold text-sm">{item.label}</span>
                    {isChecked ? (
                        <div className="bg-operational-500 text-white rounded-full p-0.5 animate-pop"><Check className="w-4 h-4" /></div>
                    ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-industrial-300 bg-white" />
                    )}
                  </button>
                )})}
              </div>
            </div>
            
             {/* Spacer to prevent bottom content from being hidden by mobile nav if needed */}
             <div className="h-4"></div>
         </div>
      </div>
    </div>
  );
};

export default DriverDashboard;