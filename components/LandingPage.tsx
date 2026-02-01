import React from 'react';
import { 
  Activity, 
  BarChart3, 
  ShieldCheck, 
  Truck, 
  ArrowRight, 
  Wrench, 
  Users, 
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  Play
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  return (
    <div className="min-h-screen font-sans bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">AutoCam</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#solucion" className="hover:text-white transition-colors">Solución</a>
            <a href="#beneficios" className="hover:text-white transition-colors">Beneficios</a>
            <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
          </div>
          <button 
            onClick={onEnterApp}
            className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded font-medium text-sm transition-all shadow-[0_0_15px_rgba(2,132,199,0.3)]"
          >
            Acceso Clientes
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
        {/* Background Grid & Effects */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.9),rgba(15,23,42,0.95)),url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-900/50 border border-brand-700/50 text-brand-300 text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
              Nuevo Sistema de Diagnóstico IA v2.5
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              Detectá fallas antes de que detengan tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">flota</span>.
            </h1>
            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              La plataforma de gestión para maquinaria pesada que reemplaza el caos de papeles y WhatsApp por control visual en tiempo real. Reducí tiempos muertos hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onEnterApp}
                className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all shadow-lg shadow-brand-900/50 group"
              >
                Solicitar Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white border border-slate-700 hover:bg-slate-800 transition-all">
                <Play className="w-5 h-5 fill-current" />
                Ver Video
              </button>
            </div>
            <div className="pt-8 border-t border-slate-800 flex items-center gap-8 text-slate-500 text-sm font-medium">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-500" /> Sin instalación</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-500" /> Soporte 24/7</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-500" /> Multi-dispositivo</span>
            </div>
          </div>

          {/* Abstract Dashboard Visual */}
          <div className="relative lg:h-[600px] w-full hidden lg:block">
            <div className="absolute top-10 right-0 w-[90%] bg-slate-800 rounded-xl border border-slate-700 p-4 shadow-2xl opacity-90 transform translate-x-10">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="space-y-4">
                <div className="h-32 bg-slate-700/50 rounded-lg animate-pulse"></div>
                <div className="h-8 w-2/3 bg-slate-700/50 rounded animate-pulse delay-75"></div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-20 bg-brand-900/20 border border-brand-500/30 rounded-lg"></div>
                  <div className="h-20 bg-slate-700/50 rounded-lg"></div>
                  <div className="h-20 bg-slate-700/50 rounded-lg"></div>
                </div>
              </div>
            </div>
             <div className="absolute bottom-20 left-0 w-[60%] bg-slate-900 rounded-xl border border-slate-700 p-6 shadow-2xl transform -translate-x-4 translate-y-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-500/10 rounded-full">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Alerta Crítica</h4>
                  <p className="text-slate-400 text-sm">Frenos: Presión Baja</p>
                </div>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 mb-4">
                <div className="bg-red-500 h-2 rounded-full w-[85%]"></div>
              </div>
              <button onClick={onEnterApp} className="w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-medium transition-colors">
                Ver Detalles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">El mantenimiento tradicional es ciego</h2>
            <p className="text-lg text-slate-600">
              ¿Cuántas veces una "pequeña falla" detuvo un camión por días? El papel, el Excel y los mensajes de WhatsApp no escalan.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <AlertTriangle className="w-10 h-10 text-red-500" />,
                title: "Fallas Sorpresa",
                desc: "Problemas que podrían haberse detectado hace semanas causan paradas críticas."
              },
              {
                icon: <BarChart3 className="w-10 h-10 text-slate-400" />,
                title: "Costos Ocultos",
                desc: "Sin historial centralizado, es imposible saber qué unidad es un pasivo financiero."
              },
              {
                icon: <Users className="w-10 h-10 text-slate-400" />,
                title: "Desconexión Total",
                desc: "El taller no sabe lo que pasa en ruta hasta que llega la grúa."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-300 transition-all hover:shadow-lg group">
                <div className="mb-6 p-4 bg-white rounded-xl shadow-sm w-fit group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution / Features */}
      <section id="solucion" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="mt-1 p-2 bg-brand-100 rounded-lg">
                    <Smartphone className="w-6 h-6 text-brand-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Control Visual Inmediato</h3>
                    <p className="text-slate-600 mt-2">Semáforos de estado (Verde, Amarillo, Rojo). Sepa qué unidades están listas y cuáles necesitan atención en segundos.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                   <div className="mt-1 p-2 bg-brand-100 rounded-lg">
                    <Activity className="w-6 h-6 text-brand-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Diagnóstico Asistido por IA</h3>
                    <p className="text-slate-600 mt-2">Nuestra IA analiza síntomas y fotos para sugerir reparaciones, reduciendo el tiempo de triaje en un 60%.</p>
                  </div>
                </div>
                 <div className="flex gap-4 items-start">
                   <div className="mt-1 p-2 bg-brand-100 rounded-lg">
                    <ShieldCheck className="w-6 h-6 text-brand-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Historial de Vida</h3>
                    <p className="text-slate-600 mt-2">Cada tuerca ajustada queda registrada. Auditoría completa por unidad.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative">
               <div className="absolute -top-4 -right-4 bg-brand-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg transform rotate-3">
                Vista de Taller
               </div>
               {/* Mock UI snippet */}
               <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <h4 className="font-bold text-slate-700">Flota Activa</h4>
                    <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold">92% Operativa</span>
                  </div>
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Truck className="w-5 h-5 text-red-600" />
                        <div>
                            <div className="font-bold text-slate-800">Camión Minero #04</div>
                            <div className="text-xs text-red-600 font-semibold">Falla en Sistema Hidráulico</div>
                        </div>
                    </div>
                    <button className="px-3 py-1 bg-white border border-red-200 text-red-600 text-xs rounded font-bold shadow-sm">Ver</button>
                  </div>
                  <div className="p-4 bg-green-50 border border-green-100 rounded-xl flex items-center justify-between opacity-75">
                    <div className="flex items-center gap-3">
                        <Truck className="w-5 h-5 text-green-600" />
                        <div>
                            <div className="font-bold text-slate-800">Excavadora CAT-20</div>
                            <div className="text-xs text-green-600 font-semibold">Operativa</div>
                        </div>
                    </div>
                     <button className="px-3 py-1 bg-white border border-green-200 text-green-600 text-xs rounded font-bold shadow-sm">Ver</button>
                  </div>
                  <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Wrench className="w-5 h-5 text-yellow-600" />
                        <div>
                            <div className="font-bold text-slate-800">Generador Diesel</div>
                            <div className="text-xs text-yellow-600 font-semibold">Mantenimiento Programado</div>
                        </div>
                    </div>
                     <button className="px-3 py-1 bg-white border border-yellow-200 text-yellow-600 text-xs rounded font-bold shadow-sm">Ver</button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">¿Listo para modernizar tu taller?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Únete a las empresas líderes que ya controlan su flota con AutoCam. Prueba la demo interactiva ahora mismo, sin registros.
          </p>
          <button 
            onClick={onEnterApp}
            className="bg-brand-600 hover:bg-brand-500 text-white px-10 py-5 rounded-lg font-bold text-xl shadow-lg hover:shadow-brand-500/25 transition-all transform hover:-translate-y-1"
          >
            Iniciar Demo Interactiva
          </button>
          <p className="mt-6 text-sm text-slate-500">No requiere tarjeta de crédito • Acceso inmediato</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-brand-600" />
              <span className="text-xl font-bold text-white">AutoCam</span>
            </div>
            <p className="text-sm max-w-sm">
              Plataforma integral para gestión de maquinaria pesada. 
              Diagnóstico, mantenimiento y control en una sola pantalla.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Producto</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-500">Características</a></li>
              <li><a href="#" className="hover:text-brand-500">Precios</a></li>
              <li><a href="#" className="hover:text-brand-500">Hardware</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-500">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-brand-500">Contacto</a></li>
              <li><a href="#" className="hover:text-brand-500">Soporte</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-900 text-xs text-center">
          © 2024 AutoCam Heavy Industries. Todos los derechos reservados.
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a href="#" className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition-all hover:scale-110">
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
      </a>
    </div>
  );
};

export default LandingPage;